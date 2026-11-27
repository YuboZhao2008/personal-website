import type { ProjectStatus } from "@/data/projects";

type StampInk = "ink" | "blue" | "red";

interface StampProps {
  readonly children: string;
  readonly ink?: StampInk;
  readonly tilt?: number;
  readonly land?: boolean;
  readonly className?: string;
}

/** A rubber stamp. `land` plays the one-shot landing animation on mount. */
export function Stamp({ children, ink = "ink", tilt = -4, land = false, className = "" }: StampProps) {
  return (
    <span
      className={`stamp stamp--${ink}${land ? " stamp--land" : ""} ${className}`.trim()}
      style={{ "--stamp-tilt": `${tilt}deg` } as React.CSSProperties}
    >
      {children}
    </span>
  );
}

const STATUS_INK: Record<ProjectStatus, StampInk> = {
  BUILT: "blue",
  PROTOTYPE: "ink",
  TESTBED: "ink",
  "RESEARCH PROTOTYPE": "ink",
};

export function StatusStamp({ status }: { readonly status: ProjectStatus }) {
  return (
    <Stamp ink={STATUS_INK[status]} tilt={-3}>
      {status}
    </Stamp>
  );
}
