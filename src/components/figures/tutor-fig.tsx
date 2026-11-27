"use client";

import { useRef, useState } from "react";
import { parseAnswer } from "@/lib/tutor/citations";

const PAGE_COUNT = 32;
const PAGES = [13, 14, 15, 16, 17] as const;
type PageNo = (typeof PAGES)[number];

const PAGE_CONTENT: Record<PageNo, { readonly heading: string; readonly text: string; readonly formula?: string }> = {
  13: { heading: "7.1 Descent directions", text: "The negative gradient points along the steepest local decrease of the loss." },
  14: { heading: "7.2 Step size", text: "Each update moves the parameters against the gradient, scaled by the step size η.", formula: "θ(t+1) = θ(t) − η ∇L(θ(t))" },
  15: { heading: "7.3 Smoothness", text: "A loss is L-smooth when its gradient changes by at most L per unit of distance." },
  16: { heading: "7.4 Convergence", text: "For an L-smooth loss, gradient descent with 0 < η < 2/L strictly decreases the loss when the gradient is nonzero. At a stationary point the update leaves it unchanged.", formula: "0 < η < 2 / L" },
  17: { heading: "7.5 Schedules", text: "Decaying η trades early speed for late stability." },
};

const QUESTION = "How does η affect the loss after one update?";
const ANSWER =
  "The step size η scales how far the update moves against the gradient [p. 14]. For an L-smooth loss and a nonzero gradient, any step size in (0, 2/L) guarantees a lower loss after the update [p. 16].";

export function TutorFig() {
  const [page, setPage] = useState<PageNo>(14);
  const [selected, setSelected] = useState(false);
  const [asked, setAsked] = useState(false);
  const [cited, setCited] = useState<number | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const content = PAGE_CONTENT[page];

  function jumpTo(target: number) {
    if (!PAGES.includes(target as PageNo)) return;
    setPage(target as PageNo);
    setCited(target);
    pageRef.current?.focus({ preventScroll: true });
    pageRef.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className="fig tutor" data-testid="tutor-fig">
      <div className="tutor__doc">
        <div
          ref={pageRef}
          tabIndex={-1}
          role="region"
          className="tutor__page"
          data-cited={cited === page}
          data-testid="tutor-page"
          aria-label={`Lecture 7, page ${page} of ${PAGE_COUNT}`}
        >
          <p className="tutor__running label">Lecture 7 · Gradient descent · p. {page}</p>
          <p className="tutor__heading">{content.heading}</p>
          <p className="tutor__text">{content.text}</p>
          {content.formula ? (
            page === 14 ? (
              <button
                type="button"
                className="tutor__formula"
                aria-pressed={selected}
                onClick={() => setSelected(!selected)}
              >
                <span className="mono">{content.formula}</span>
              </button>
            ) : (
              <p className="tutor__formula tutor__formula--static mono">{content.formula}</p>
            )
          ) : null}
        </div>
        <nav className="tutor__thumbs" aria-label="Lecture pages">
          {PAGES.map((n) => (
            <button
              key={n}
              type="button"
              className="tutor__thumb"
              aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined}
              onClick={() => {
                setPage(n);
                setCited(null);
              }}
            >
              {n}
            </button>
          ))}
        </nav>
      </div>

      <div className="tutor__chat">
        <p className="tutor__step label">
          {selected ? "Selection: equation, p. 14" : "1 · Select the equation on p. 14"}
        </p>
        <button
          type="button"
          className="btn btn--small"
          disabled={!selected}
          onClick={() => setAsked(true)}
        >
          Ask: {QUESTION}
        </button>
        <div role="status">
        {asked ? (
          <p className="tutor__answer" data-testid="tutor-answer">
            {parseAnswer(ANSWER, PAGE_COUNT).map((part, index) =>
              part.type === "text" ? (
                <span key={index}>{part.value}</span>
              ) : (
                <button
                  key={index}
                  type="button"
                  className="cite"
                  onClick={() => jumpTo(part.page)}
                >
                  {part.raw}
                  <span className="visually-hidden">, open page {part.page}</span>
                </button>
              ),
            )}
          </p>
        ) : null}
        </div>
      </div>
    </div>
  );
}
