"use client";

import { useEffect, useState } from "react";
import { useMotionAllowed } from "@/hooks/use-motion-allowed";
import { Stamp } from "@/components/pad/stamp";

const STAGE_MS = 650;
const STAGES = [
  { id: "game", title: "Warcraft III", detail: "Lua instrumentation serializes combat state", packet: '{"hp": 412, "hp_max": 650, "target": "footman_2", "dist": 3.2}' },
  { id: "bridge", title: "Python–Lua bridge", detail: "observation leaves the sandbox", packet: "obs → Python runtime" },
  { id: "agent", title: "Agent", detail: "selects an action (PPO experiments)", packet: '{"cmd": "attack", "target": "footman_2"}' },
  { id: "queue", title: "Command queue", detail: "dispatches in order, no stale repeats", packet: "attack → in-game Lua controller" },
] as const;

export function WarcraftFig() {
  const motion = useMotionAllowed();
  const [stage, setStage] = useState(-1);
  const [running, setRunning] = useState(false);

  const active = running && motion && stage < STAGES.length - 1;
  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => setStage((s) => s + 1), stage < 0 ? 0 : STAGE_MS);
    return () => window.clearTimeout(timer);
  }, [active, stage]);

  function tick() {
    if (active) return;
    if (motion) {
      setStage(-1);
      setRunning(true);
    } else {
      setStage(STAGES.length - 1);
    }
  }

  const current = stage >= 0 ? STAGES[stage] : null;

  return (
    <div className="fig loop" data-testid="warcraft-fig">
      <ol className="loop__ring">
        {STAGES.map((s, index) => (
          <li key={s.id} className="loop__node" data-active={index === stage} data-done={index < stage}>
            <span className="loop__idx mono">{index + 1}</span>
            <span className="loop__title">{s.title}</span>
            <span className="loop__detail">{s.detail}</span>
          </li>
        ))}
      </ol>
      <div className="loop__packet">
        <span className="label">Packet</span>
        <code data-testid="warcraft-packet">{current ? current.packet : "—"}</code>
      </div>
      <div className="loop__foot">
        <button type="button" className="btn btn--small" onClick={tick} aria-disabled={active}>
          Run one tick
        </button>
        <Stamp ink="ink" tilt={-3} className="loop__stamp">
          Not a trained agent
        </Stamp>
      </div>
      <p className="visually-hidden" aria-live="polite">
        {current ? `Stage ${stage + 1} of ${STAGES.length}: ${current.title}, ${current.detail}.` : ""}
      </p>
    </div>
  );
}
