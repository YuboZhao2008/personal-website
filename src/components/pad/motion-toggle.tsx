"use client";

import { useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void): () => void {
  const media = matchMedia(QUERY);
  media.addEventListener("change", onChange);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => {
    media.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

type MotionMode = "on" | "paused" | "reduced";

function snapshot(): MotionMode {
  if (matchMedia(QUERY).matches) return "reduced";
  return document.documentElement.dataset.motion === "paused" ? "paused" : "on";
}

export function MotionToggle() {
  const mode = useSyncExternalStore(subscribe, snapshot, (): MotionMode => "on");
  const label = mode === "reduced" ? "Motion reduced" : mode === "paused" ? "Resume motion" : "Pause motion";

  return (
    <button
      type="button"
      className="motion-toggle"
      disabled={mode === "reduced"}
      onClick={() => {
        document.documentElement.dataset.motion = mode === "paused" ? "running" : "paused";
      }}
    >
      {mode === "on" ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
}
