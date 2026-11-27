"use client";

import { useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import {
  GATE_STEPS,
  gateReducer,
  initialGateState,
  isStepRevealed,
  regressionResult,
  verdictOf,
  type GateStepId,
} from "@/lib/gate/gate-run";
import { useMotionAllowed } from "@/hooks/use-motion-allowed";
import { Stamp } from "@/components/pad/stamp";

const STEP_DELAY_MS = 520;
const LABELS: Record<GateStepId, string> = {
  given: "Given",
  find: "Find",
  review: "Review",
  evidence: "Evidence",
  regression: "Regression",
  verdict: "Result",
};

function Mark({ pass }: { readonly pass: boolean }) {
  return pass ? (
    <Check className="gate__mark gate__mark--pass" size={18} strokeWidth={2.5} role="img" aria-label="pass" />
  ) : (
    <X className="gate__mark gate__mark--fail" size={18} strokeWidth={2.5} role="img" aria-label="fail" />
  );
}

function StepBody({ id, fixed }: { readonly id: GateStepId; readonly fixed: boolean }) {
  const regression = regressionResult(fixed);
  switch (id) {
    case "given":
      return (
        <>
          <span>A change to the task API, approved in review.</span>
          {fixed ? (
            <code className="gate__patch">+ if (!body.title?.trim()) return 400</code>
          ) : null}
        </>
      );
    case "find":
      return <span>Can the change be marked verified?</span>;
    case "review":
      return (
        <span className="gate__check">
          <Mark pass /> Review approved
        </span>
      );
    case "evidence":
      return (
        <span className="gate__check">
          <Mark pass /> Diff, review notes and test log attached
        </span>
      );
    case "regression":
      return (
        <span className="gate__http">
          <code>
            {regression.method} {regression.path} {regression.body}
          </code>
          <span className="gate__check">
            <Mark pass={regression.passed} />
            <code>
              expected {regression.expected} · got{" "}
              <strong className={regression.passed ? "is-pass" : "is-fail"}>{regression.actual}</strong>
            </code>
          </span>
        </span>
      );
    case "verdict":
      return null;
  }
}

export function GateRun() {
  const motion = useMotionAllowed();
  const [state, dispatch] = useReducer(gateReducer, true, initialGateState);
  const [autoplay, setAutoplay] = useState(false);
  const played = useRef(false);
  const verdict = verdictOf(state);

  // The authored moment: on first load with motion allowed, the sheet writes itself out.
  // Layout effect so the reset lands before the first client paint.
  useLayoutEffect(() => {
    if (!motion || played.current) return;
    played.current = true;
    dispatch({ type: "replay" });
    setAutoplay(true);
  }, [motion]);

  const playing = autoplay && motion && state.revealed < GATE_STEPS.length;
  const done = state.revealed >= GATE_STEPS.length;
  useEffect(() => {
    // Pausing motion mid-run finishes the run instead of freezing it half-written.
    if (autoplay && !motion && !done) dispatch({ type: "complete" });
  }, [autoplay, motion, done]);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => dispatch({ type: "step" }), STEP_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [playing, state.revealed]);

  function rerun(action: "applyFix" | "revertFix" | "replay") {
    dispatch({ type: action });
    if (motion) setAutoplay(true);
    else if (action !== "replay") dispatch({ type: "complete" });
  }

  const regression = regressionResult(state.fixed);
  const announcement =
    verdict === "blocked"
      ? `Verification blocked: the regression check returned ${regression.actual}, expected ${regression.expected}.`
      : verdict === "verified"
        ? `Verified: the regression check returned ${regression.actual} as expected.`
        : state.revealed === 0
          ? "Run reset. Press Step to reveal each check."
          : "";

  return (
    <div className="gate" data-testid="gate-run" data-verdict={verdict} data-live={motion}>
      <ol className="gate__rows">
        {GATE_STEPS.map((id) => {
          const shown = isStepRevealed(state, id);
          return (
            <li key={id} className="gate__row" data-shown={shown} aria-hidden={!shown}>
              <span className="gate__label">{LABELS[id]}</span>
              <span className="gate__body">
                {id === "verdict" ? (
                  <span className="gate__verdict">
                    {shown ? (
                      <Stamp
                        key={`${state.fixed}`}
                        ink={verdict === "verified" ? "blue" : "red"}
                        tilt={verdict === "verified" ? -5 : -8}
                        land={motion}
                        className="gate__stamp"
                      >
                        {verdict === "verified" ? "Verified" : "Blocked"}
                      </Stamp>
                    ) : null}
                  </span>
                ) : (
                  <StepBody id={id} fixed={state.fixed} />
                )}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="visually-hidden" aria-live="polite" data-testid="gate-announcement">
        {announcement}
      </p>
      <div className="gate__controls" role="group" aria-label="Gate run controls">
        <button
          type="button"
          className="btn btn--small"
          onClick={() => {
            if (!done) dispatch({ type: "step" });
          }}
          aria-disabled={done}
        >
          Step
        </button>
        <button type="button" className="btn btn--small" onClick={() => rerun("replay")}>
          Replay
        </button>
        <button
          type="button"
          className="btn btn--small"
          aria-pressed={state.fixed}
          onClick={() => rerun(state.fixed ? "revertFix" : "applyFix")}
        >
          Apply fix
        </button>
      </div>
    </div>
  );
}
