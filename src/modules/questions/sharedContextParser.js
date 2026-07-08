const CONTEXT_START_PATTERN = /\b(use|read|refer to|based on|from)\b.*\b(following|below|information|data|table|case)\b/i;

function wordToCount(text = "") {
  const lower = text.toLowerCase();
  const digit = lower.match(/next\s+(\d{1,2})\s+questions?/);
  if (digit) return Number(digit[1]);
  if (/next\s+two\s+questions?/.test(lower)) return 2;
  if (/next\s+three\s+questions?/.test(lower)) return 3;
  if (/next\s+four\s+questions?/.test(lower)) return 4;
  return 1;
}

export function isSharedContextStart(line = "") {
  return CONTEXT_START_PATTERN.test(line) && /\b(next|questions?|answer)\b/i.test(line);
}

export function createSharedContext(lines = [], startQuestionNumber = null) {
  const text = lines.join("\n").trim();
  const count = wordToCount(text);
  const appliesTo = startQuestionNumber
    ? Array.from({ length: count }, (_, index) => `Q${startQuestionNumber + index}`)
    : [];

  return {
    text,
    count,
    remaining: count,
    appliesTo,
  };
}
