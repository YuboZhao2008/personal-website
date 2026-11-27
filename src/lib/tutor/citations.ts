export type AnswerPart =
  | { readonly type: "text"; readonly value: string }
  | { readonly type: "cite"; readonly page: number; readonly raw: string };

const CITATION = /\[p\.\s?(\d+)\]/g;

function pushText(parts: AnswerPart[], value: string): void {
  if (value === "") return;
  const last = parts[parts.length - 1];
  if (last && last.type === "text") {
    parts[parts.length - 1] = { type: "text", value: last.value + value };
  } else {
    parts.push({ type: "text", value });
  }
}

export function parseAnswer(text: string, pageCount: number): readonly AnswerPart[] {
  if (typeof text !== "string" || text === "") return [];
  const parts: AnswerPart[] = [];
  let cursor = 0;
  for (const match of text.matchAll(CITATION)) {
    const index = match.index ?? 0;
    const raw = match[0];
    const page = Number(match[1]);
    pushText(parts, text.slice(cursor, index));
    cursor = index + raw.length;
    if (Number.isSafeInteger(page) && page >= 1 && page <= pageCount) {
      parts.push({ type: "cite", page, raw });
    } else {
      pushText(parts, raw);
    }
  }
  pushText(parts, text.slice(cursor));
  return parts;
}
