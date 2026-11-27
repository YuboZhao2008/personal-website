export type GateStepId = "given" | "find" | "review" | "evidence" | "regression" | "verdict";

export const GATE_STEPS: readonly GateStepId[] = ["given", "find", "review", "evidence", "regression", "verdict"];

const TOTAL_STEPS = GATE_STEPS.length;

function assertNever(value: never): never {
  throw new Error(`Unhandled gate action: ${JSON.stringify(value)}`);
}

export interface GateState {
  readonly revealed: number;
  readonly fixed: boolean;
}

export type GateAction =
  | { type: "step" }
  | { type: "replay" }
  | { type: "complete" }
  | { type: "applyFix" }
  | { type: "revertFix" };

export type Verdict = "pending" | "blocked" | "verified";

export interface RegressionResult {
  readonly method: "POST";
  readonly path: "/tasks";
  readonly body: string;
  readonly expected: 400;
  readonly actual: 201 | 400;
  readonly passed: boolean;
}

export interface GateEvidence {
  readonly reviewPassed: boolean;
  readonly evidenceAttached: boolean;
  readonly regressionPassed: boolean;
}

export function initialGateState(revealAll: boolean): GateState {
  return { revealed: revealAll ? TOTAL_STEPS : 0, fixed: false };
}

export function gateReducer(state: GateState, action: GateAction): GateState {
  switch (action.type) {
    case "step":
      return state.revealed >= TOTAL_STEPS ? state : { ...state, revealed: state.revealed + 1 };
    case "replay":
      return { ...state, revealed: 0 };
    case "complete":
      return { ...state, revealed: TOTAL_STEPS };
    case "applyFix":
      return state.fixed ? state : { fixed: true, revealed: 0 };
    case "revertFix":
      return state.fixed ? { fixed: false, revealed: 0 } : state;
    default:
      return assertNever(action);
  }
}

export function regressionResult(fixed: boolean): RegressionResult {
  return {
    method: "POST",
    path: "/tasks",
    body: '{"title": ""}',
    expected: 400,
    actual: fixed ? 400 : 201,
    passed: fixed,
  };
}

export function gateEvidence(state: GateState): GateEvidence {
  return {
    reviewPassed: true,
    evidenceAttached: true,
    regressionPassed: regressionResult(state.fixed).passed,
  };
}

export function canVerify(evidence: GateEvidence): boolean {
  return evidence.reviewPassed && evidence.evidenceAttached && evidence.regressionPassed;
}

export function verdictOf(state: GateState): Verdict {
  if (state.revealed < TOTAL_STEPS) return "pending";
  return canVerify(gateEvidence(state)) ? "verified" : "blocked";
}

export function isStepRevealed(state: GateState, id: GateStepId): boolean {
  return GATE_STEPS.indexOf(id) < state.revealed;
}
