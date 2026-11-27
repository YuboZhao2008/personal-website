"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SAMPLE_TENSORS, formatMiB, summarizeStorage } from "@/lib/tensor/storage-diff";

const STRIPS = 8;
// Which horizontal strips of storage s0 each tensor reads (c = a[::2] takes every other row).
const COVER: Readonly<Record<string, ((strip: number) => boolean) | undefined>> = {
  a: () => true,
  b: () => true,
  c: (strip) => strip % 2 === 0,
  d: () => true,
};

export function TensorFig() {
  const [live, setLive] = useState<ReadonlySet<string>>(() => new Set(SAMPLE_TENSORS.map((t) => t.id)));
  const tensors = SAMPLE_TENSORS.filter((t) => live.has(t.id));
  const summary = summarizeStorage(tensors);
  const storages = ["s0", "s1"] as const;

  function toggle(id: string) {
    setLive((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="fig tensor" data-testid="tensor-fig">
      <ul className="tensor__code" aria-label="Sample tensors">
        {SAMPLE_TENSORS.map((t) => (
          <li key={t.id}>
            <label className="tensor__line">
              <input type="checkbox" checked={live.has(t.id)} onChange={() => toggle(t.id)} />
              <i className={`tensor__ref tensor__ref--${t.id} tensor__swatch`} aria-hidden="true" />
              <code>{t.expr}</code>
              <span className="tensor__store mono">
                <ArrowRight size={12} aria-hidden="true" /> {t.storageId}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <div className="tensor__map" aria-hidden="true">
        {storages.map((sid) => {
          const users = tensors.filter((t) => t.storageId === sid);
          return (
            <div key={sid} className="tensor__storage" data-live={users.length > 0}>
              <span className="label">
                storage {sid} · {formatMiB(SAMPLE_TENSORS.find((t) => t.storageId === sid)?.storageBytes ?? 0)}{" "}
                {users.length > 1 ? `· shared by ${users.map((t) => t.id).join(", ")}` : ""}
              </span>
              <div className="tensor__strips">
                {Array.from({ length: STRIPS }, (_, strip) => (
                  <span key={strip} className="tensor__strip">
                    {users
                      .filter((t) => (COVER[t.id] ?? (() => true))(strip))
                      .map((t) => (
                        <i key={t.id} className={`tensor__ref tensor__ref--${t.id}`} />
                      ))}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <p className="visually-hidden" aria-live="polite">
        {`Logical size ${formatMiB(summary.logicalBytes)}, retained memory ${formatMiB(summary.retainedBytes)}.`}
      </p>
      <dl className="tensor__totals" data-testid="tensor-totals">
        <div>
          <dt className="label">Logical size</dt>
          <dd data-testid="tensor-logical">{formatMiB(summary.logicalBytes)}</dd>
        </div>
        <div>
          <dt className="label">Retained memory</dt>
          <dd data-testid="tensor-retained" className="answer-box">
            {formatMiB(summary.retainedBytes)}
          </dd>
        </div>
        <div>
          <dt className="label">Not double-counted</dt>
          <dd>{formatMiB(summary.doubleCountedBytes)}</dd>
        </div>
      </dl>
    </div>
  );
}
