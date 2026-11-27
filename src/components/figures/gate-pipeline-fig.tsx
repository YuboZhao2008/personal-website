import { ArrowUp } from "lucide-react";

/** Static block diagram of the gate: three inputs, one gate, and the blocked path. */
export function GatePipelineFig() {
  return (
    <div className="fig fig--gate">
      <svg
        viewBox="0 0 560 280"
        className="fig__svg"
        role="img"
        aria-labelledby="gate-fig-title"
      >
        <title id="gate-fig-title">
          Review passes and evidence is attached, but the regression check fails, so the gate
          stays closed and the change is not verified.
        </title>
        <defs>
          <marker id="arrow-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="svg-ink-fill" />
          </marker>
        </defs>
        <g className="svg-box">
          <rect x="20" y="20" width="160" height="60" />
          <rect x="20" y="110" width="160" height="60" />
          <rect x="20" y="200" width="160" height="60" className="svg-box--fail" />
          <rect x="260" y="80" width="100" height="120" />
          <rect x="420" y="110" width="120" height="60" />
        </g>
        <g className="svg-text">
          <text x="40" y="56">Review</text>
          <text x="40" y="146">Evidence</text>
          <text x="40" y="236" className="svg-text--fail">Regression</text>
          <text x="282" y="146">GATE</text>
          <text x="440" y="146">Verified</text>
        </g>
        <g className="svg-mark">
          <path d="M150 50 l6 6 l12 -14" />
          <path d="M150 140 l6 6 l12 -14" />
          <path d="M150 224 l14 14 M164 224 l-14 14" className="svg-mark--fail" />
        </g>
        <g className="svg-line">
          <path d="M180 50 H220 V120 H258" markerEnd="url(#arrow-ink)" />
          <path d="M180 140 H258" markerEnd="url(#arrow-ink)" />
          <path d="M180 230 H220 V160 H258" className="svg-line--fail" />
          <path d="M360 140 H418" strokeDasharray="6 6" />
        </g>
        <g className="svg-block">
          <line x1="386" y1="118" x2="386" y2="162" />
          <line x1="378" y1="118" x2="394" y2="118" />
          <line x1="378" y1="162" x2="394" y2="162" />
        </g>
        <text x="262" y="262" className="svg-note">got 201, expected 400 · gate holds</text>
      </svg>
      <a className="fig__jump label" href="#home">
        Run it live on sheet 01 <ArrowUp size={12} strokeWidth={2.5} aria-hidden="true" />
      </a>
    </div>
  );
}
