import { getSubpartMarker, isSubpartLine } from "./detectQuestionBoundaries";
import { normalizeQuestionText } from "./normalizeQuestionText";

export function detectSubparts(lines = []) {
  const subparts = [];
  let current = null;

  lines.forEach((line) => {
    if (isSubpartLine(line)) {
      if (current) subparts.push({ ...current, text: normalizeQuestionText(current.lines) });
      current = {
        id: getSubpartMarker(line),
        lines: [line],
      };
      return;
    }

    if (current) current.lines.push(line);
  });

  if (current) subparts.push({ ...current, text: normalizeQuestionText(current.lines) });
  return subparts.map(({ id, text }) => ({ id, text }));
}
