export interface PinchConfig {
  readonly pressAt: number;
  readonly releaseAt: number;
  readonly maxLostFrames: number;
}

export const DEFAULT_PINCH_CONFIG: PinchConfig = { pressAt: 0.3, releaseAt: 0.4, maxLostFrames: 5 };

export type PinchEventKind = "down" | "up" | "tracking-lost" | "safeguard-release" | "tracking-restored";

export interface PinchEvent {
  readonly seq: number;
  readonly kind: PinchEventKind;
}

export interface PinchState {
  readonly distance: number;
  readonly held: boolean;
  readonly tracking: boolean;
  readonly lostFrames: number;
  readonly seq: number;
  readonly log: readonly PinchEvent[];
}

export type PinchAction =
  | { readonly type: "distance"; readonly value: number }
  | { readonly type: "frameLost" }
  | { readonly type: "restore" }
  | { readonly type: "reset" };

const LOG_LIMIT = 8;

function assertNever(value: never): never {
  throw new Error(`Unhandled pinch action: ${JSON.stringify(value)}`);
}
const INITIAL_DISTANCE = 0.7;

export function initialPinchState(): PinchState {
  return { distance: INITIAL_DISTANCE, held: false, tracking: true, lostFrames: 0, seq: 0, log: [] };
}

function withEvents(state: PinchState, kinds: readonly PinchEventKind[]): PinchState {
  const events = kinds.map((kind, i) => ({ seq: state.seq + i + 1, kind }));
  return {
    ...state,
    seq: state.seq + kinds.length,
    log: [...state.log, ...events].slice(-LOG_LIMIT),
  };
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function onDistance(state: PinchState, value: number, config: PinchConfig): PinchState {
  if (!state.tracking || Number.isNaN(value)) return state;
  const distance = clamp01(value);
  if (!state.held && distance <= config.pressAt) {
    return withEvents({ ...state, distance, held: true }, ["down"]);
  }
  if (state.held && distance >= config.releaseAt) {
    return withEvents({ ...state, distance, held: false }, ["up"]);
  }
  return { ...state, distance };
}

function onFrameLost(state: PinchState, config: PinchConfig): PinchState {
  const kinds: PinchEventKind[] = state.tracking ? ["tracking-lost"] : [];
  const lostFrames = state.lostFrames + 1;
  const release = state.held && lostFrames >= config.maxLostFrames;
  if (release) kinds.push("safeguard-release");
  return withEvents({ ...state, tracking: false, lostFrames, held: release ? false : state.held }, kinds);
}

export function pinchReducer(
  state: PinchState,
  action: PinchAction,
  config: PinchConfig = DEFAULT_PINCH_CONFIG,
): PinchState {
  switch (action.type) {
    case "distance":
      return onDistance(state, action.value, config);
    case "frameLost":
      return onFrameLost(state, config);
    case "restore":
      return state.tracking ? state : withEvents({ ...state, tracking: true, lostFrames: 0 }, ["tracking-restored"]);
    case "reset":
      return initialPinchState();
    default:
      return assertNever(action);
  }
}
