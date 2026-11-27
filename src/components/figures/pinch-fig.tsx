"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import {
  DEFAULT_PINCH_CONFIG,
  initialPinchState,
  pinchReducer,
  type PinchAction,
  type PinchState,
} from "@/lib/pinch/pinch-session";
import { useMotionAllowed } from "@/hooks/use-motion-allowed";

const FRAME_MS = 140;
const cfg = DEFAULT_PINCH_CONFIG;

function reducer(state: PinchState, action: PinchAction): PinchState {
  return pinchReducer(state, action, cfg);
}

const EVENT_TEXT: Record<string, string> = {
  down: "mouse down (pinch closed)",
  up: "mouse up (pinch opened)",
  "tracking-lost": "tracking lost",
  "safeguard-release": "SAFEGUARD: held button released",
  "tracking-restored": "tracking restored",
};

export function PinchFig() {
  const motion = useMotionAllowed();
  const [state, dispatch] = useReducer(reducer, undefined, initialPinchState);
  const [dropping, setDropping] = useState(false);
  const restoreRef = useRef<HTMLButtonElement>(null);

  // Drop tracking one simulated frame at a time until the safeguard threshold.
  const losing = dropping && state.lostFrames < cfg.maxLostFrames;
  useEffect(() => {
    if (!losing) return;
    const timer = window.setTimeout(() => dispatch({ type: "frameLost" }), motion ? FRAME_MS : 0);
    return () => window.clearTimeout(timer);
  }, [losing, state.lostFrames, motion]);

  const gap = 18 + state.distance * 150;
  // Announce transitions only; the frame counter stays visual.
  const status = `Button ${state.held ? "held" : "up"}. Tracking ${state.tracking ? "ok" : "lost"}.`;

  return (
    <div className="fig pinch" data-testid="pinch-fig" data-held={state.held}>
      <svg viewBox="0 0 300 120" className="fig__svg pinch__svg" aria-hidden="true">
        <line x1="40" y1="60" x2={40 + gap} y2="60" className={state.held ? "pinch__span is-held" : "pinch__span"} />
        <circle cx="40" cy="60" r="11" className="pinch__tip" />
        <circle cx={40 + gap} cy="60" r="11" className="pinch__tip" />
        <text x="40" y="96" className="svg-note" textAnchor="middle">thumb</text>
        <text x={40 + gap} y="96" className="svg-note" textAnchor="middle">index</text>
        {!state.tracking ? <text x="150" y="24" className="svg-note svg-text--fail" textAnchor="middle">NO HAND</text> : null}
      </svg>

      <label className="pinch__control">
        <span className="label">
          Pinch distance <span aria-hidden="true">· {state.distance.toFixed(2)}</span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(state.distance * 100)}
          aria-valuetext={state.distance.toFixed(2)}
          onChange={(event) => dispatch({ type: "distance", value: Number(event.target.value) / 100 })}
          aria-describedby="pinch-thresholds"
        />
      </label>
      <p id="pinch-thresholds" className="pinch__scale label">
        press ≤ {cfg.pressAt.toFixed(2)} · release ≥ {cfg.releaseAt.toFixed(2)} (calibrated)
      </p>

      <div className="pinch__actions">
        <button
          type="button"
          className="btn btn--small"
          onClick={() => {
            if (!state.tracking) return;
            setDropping(true);
            restoreRef.current?.focus();
          }}
          aria-disabled={!state.tracking}
        >
          Drop tracking
        </button>
        <button
          ref={restoreRef}
          type="button"
          className="btn btn--small"
          onClick={() => {
            if (state.tracking) return;
            setDropping(false);
            dispatch({ type: "restore" });
          }}
          aria-disabled={state.tracking}
        >
          Restore
        </button>
      </div>

      <dl className="pinch__status">
        <div>
          <dt className="label">Button</dt>
          <dd data-testid="pinch-button">{state.held ? "HELD" : "UP"}</dd>
        </div>
        <div>
          <dt className="label">Tracking</dt>
          <dd>{state.tracking ? "OK" : `LOST ${state.lostFrames}/${cfg.maxLostFrames}`}</dd>
        </div>
      </dl>
      <p className="visually-hidden" aria-live="polite">
        {status}
      </p>

      <ol className="event-log mono" aria-label="Input event log" data-testid="pinch-log">
        {state.log.length === 0 ? <li className="event-log__empty">Try: pinch below {cfg.pressAt.toFixed(2)}, then drop tracking.</li> : null}
        {state.log.map((event) => (
          <li key={event.seq} className={event.kind === "safeguard-release" ? "is-fail" : undefined}>
            {String(event.seq).padStart(2, "0")} {EVENT_TEXT[event.kind]}
          </li>
        ))}
      </ol>
    </div>
  );
}
