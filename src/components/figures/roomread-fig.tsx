"use client";

import { useState } from "react";

type Link = "supports" | "contradicts";

interface Claim {
  readonly id: string;
  readonly text: string;
  readonly links: Readonly<Record<string, Link>>;
}

// Fictional sample subject ("Investor X"). These are invented paraphrases, not any real person's words.
const SOURCES = [
  { id: "S1", meta: "Sample blog post", excerpt: "Teams that did best spent their first weeks with the people they meant to help." },
  { id: "S2", meta: "Sample talk notes", excerpt: "A slick deck says little; what users said matters more." },
  { id: "S3", meta: "Sample blog post", excerpt: "Build for a small group that wants it badly, and learn from them directly." },
  { id: "S4", meta: "Sample interview notes", excerpt: "The founders count for more than the slides." },
] as const;

const CLAIMS: readonly Claim[] = [
  { id: "C1", text: "Favours founders who talk to users before building", links: { S1: "supports", S3: "supports" } },
  { id: "C2", text: "Weighs a polished pitch deck heavily", links: { S2: "contradicts", S4: "contradicts" } },
  { id: "C3", text: "Prefers hardware companies", links: {} },
];

function verdict(claim: Claim): string {
  const values = Object.values(claim.links);
  const supports = values.filter((v) => v === "supports").length;
  const contradicts = values.filter((v) => v === "contradicts").length;
  if (values.length === 0) return "Abstained · no qualifying excerpt";
  if (contradicts > 0 && supports === 0) return `Contradicted · ${contradicts} excerpts against`;
  if (contradicts > 0) return `Contested · ${supports} for, ${contradicts} against`;
  return `Supported · ${supports} excerpts`;
}

export function RoomReadFig() {
  const [activeId, setActiveId] = useState<string>("C1");
  const active = CLAIMS.find((claim) => claim.id === activeId) ?? CLAIMS[0];

  return (
    <div className="fig roomread" data-testid="roomread-fig">
      <p className="sample-note">Fictional subject: Investor X · invented sample sources</p>
      <div className="roomread__claims" role="group" aria-label="Claims about Investor X">
        {CLAIMS.map((claim) => (
          <button
            key={claim.id}
            type="button"
            className="roomread__claim"
            aria-pressed={claim.id === activeId}
            onClick={() => setActiveId(claim.id)}
          >
            <span className="roomread__cid mono">{claim.id}</span> {claim.text}
          </button>
        ))}
      </div>
      <p className="roomread__verdict" aria-live="polite" data-testid="roomread-verdict">
        {active.id}: {verdict(active)}
      </p>
      <ul className="roomread__sources" aria-label="Source excerpts">
        {SOURCES.map((source) => {
          const link = active.links[source.id];
          return (
            <li key={source.id} className="roomread__source" data-link={link ?? "none"}>
              <span className="roomread__meta label">
                {source.id} · {source.meta}
                {link ? <span className={`roomread__tag roomread__tag--${link}`}> · {link}</span> : null}
              </span>
              <span className="roomread__excerpt">{source.excerpt}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
