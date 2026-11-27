import type { ReactNode } from "react";
import { sheets } from "@/data/profile";

interface SheetProps {
  readonly id: string;
  readonly title: string;
  readonly children: ReactNode;
  readonly aside?: ReactNode;
}

/** One numbered sheet of the pad: a ruled header strip, then its content. */
export function Sheet({ id, title, children, aside }: SheetProps) {
  const index = sheets.findIndex((sheet) => sheet.id === id);
  const number = String(index + 1).padStart(2, "0");
  const total = String(sheets.length).padStart(2, "0");
  const headingId = `${id}-heading`;

  return (
    <section id={id} className="sheet container" aria-labelledby={headingId}>
      <header className="sheet__strip">
        <span className="sheet__no" aria-hidden="true">
          {number}
        </span>
        <h2 id={headingId} className="sheet__title">
          {title}
        </h2>
        <span className="sheet__meta label">
          {aside ?? (
            <>
              Sheet {number} of {total}
            </>
          )}
        </span>
      </header>
      <div className="sheet__body">{children}</div>
    </section>
  );
}
