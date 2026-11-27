"use client";

import { useState } from "react";
import { joinItems } from "@/lib/text/join-items";

export interface BomItem {
  readonly item: string;
  readonly skill: string;
  readonly core: boolean;
  readonly usedIn: readonly number[];
}
export interface BomGroup {
  readonly id: string;
  readonly title: string;
  readonly context: string;
  readonly items: readonly BomItem[];
}
interface BomTablesProps {
  readonly groups: readonly BomGroup[];
  readonly problems: readonly { readonly number: number; readonly title: string }[];
}

/** Skills as a bill of materials. Pointing at a material circles the problems it went into. */
export function BomTables({ groups, problems }: BomTablesProps) {
  const [active, setActive] = useState<BomItem | null>(null);
  const clearUnlessFocused = () => {
    if (!document.activeElement?.classList.contains("bom__skill")) setActive(null);
  };
  const used = new Set(active?.usedIn ?? []);

  return (
    <div className="bom" onMouseLeave={clearUnlessFocused}>
      <ol className="bom__index" aria-label="Problems" data-testid="bom-index">
        {problems.map((p) => (
          <li key={p.number} data-circled={used.has(p.number)}>
            <a href={`#problem-${p.number}`} aria-label={`Project ${p.number}: ${p.title}`}>
              <span className="bom__index-no">{p.number}</span>
              <span className="bom__index-title">{p.title}</span>
            </a>
            <svg className="bom__circle" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
              <ellipse cx="50" cy="30" rx="47" ry="26" pathLength={1} />
            </svg>
          </li>
        ))}
      </ol>
      <p className="visually-hidden" aria-live="polite">
        {active
          ? active.usedIn.length > 0
            ? `${active.skill} is used in problems ${active.usedIn.join(", ")}.`
            : ""
          : ""}
      </p>
      <div className="bom__groups">
        {groups.map((group) => {
          const linked = group.items.filter((row) => row.usedIn.length > 0);
          const stocked = group.items.filter((row) => row.usedIn.length === 0);
          return (
            <section key={group.id} className="bom__group" aria-labelledby={`bom-${group.id}`}>
              <h3 id={`bom-${group.id}`} className="bom__heading">
                <span className="bom__group-title">{group.title}</span>
                <span className="bom__group-context">{group.context}</span>
              </h3>
              {linked.length > 0 ? (
                <table className="ruled-table bom__table">
                  <thead>
                    <tr>
                      <th scope="col">Item</th>
                      <th scope="col">Material</th>
                      <th scope="col">Used in</th>
                    </tr>
                  </thead>
                  <tbody>
                    {linked.map((row) => (
                      <tr key={row.item} data-active={active?.item === row.item} data-core={row.core}>
                        <td className="ruled-table__no">{row.item}</td>
                        <th scope="row">
                          <button
                            type="button"
                            className="bom__skill"
                            aria-pressed={active?.item === row.item}
                            onClick={() => setActive(active?.item === row.item ? null : row)}
                            onMouseEnter={() => setActive(row)}
                            onFocus={() => setActive(row)}
                          >
                            {row.skill}
                          </button>
                        </th>
                        <td className="bom__used">{joinItems(row.usedIn.map((n) => `P${n}`))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}
              {stocked.length > 0 ? (
                <p className="bom__stock">
                  <span className="label">Also in stock</span>{" "}
                  {joinItems(stocked.map((row) => row.skill))}
                </p>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}
