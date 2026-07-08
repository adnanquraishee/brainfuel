const HARD_BOUNDARY_PATTERNS = [
  { pattern: /^\s*Q(?:uestion)?\.?\s*(\d{1,3})(?:\s*[\).:-]|\s+)(?=\S)/i, explicit: true },
  { pattern: /^\s*Question\s+(\d{1,3})(?:\s*[\).:-]|\s+)(?=\S)/i, explicit: true },
  { pattern: /^\s*(\d{1,2})[\).:-]\s+(?=\S)/i, explicit: false },
];

const ROMAN_PATTERN = /^\s*(?=[IVXLCDM]{1,6}[\).:-]\s)([IVXLCDM]{1,6})[\).:-]\s+/i;
const ALPHA_SUBPART_PATTERN = /^\s*(?:\(([a-z])\)|([a-z])[\).])\s+/i;

function isLikelyQuestionLine(line = "") {
  return /\b(calculate|compute|find|determine|evaluate|solve|define|explain|describe|discuss|prove|show that|compare|differentiate|write|state|draw|prepare|what|why|how)\b/i.test(line);
}

export function detectQuestionBoundary(line = "", previousQuestionNumber = 0) {
  for (const { pattern, explicit } of HARD_BOUNDARY_PATTERNS) {
    const match = line.match(pattern);
    if (!match) continue;

    const number = Number(match[1]);
    if (!Number.isFinite(number)) continue;
    if (number <= 0 || number > 100) continue;

    const isSequential = previousQuestionNumber === 0
      ? number <= 20
      : number === previousQuestionNumber + 1 || (number > previousQuestionNumber && number <= previousQuestionNumber + 3);

    if (explicit || (isSequential && isLikelyQuestionLine(line))) {
      return {
        id: `Q${number}`,
        originalNumber: `Q${number}`,
        marker: match[0],
        number,
        kind: "numbered",
      };
    }
  }

  return null;
}

export function isSubpartLine(line = "") {
  return ALPHA_SUBPART_PATTERN.test(line) || ROMAN_PATTERN.test(line);
}

export function getSubpartMarker(line = "") {
  const alpha = line.match(ALPHA_SUBPART_PATTERN);
  if (alpha) return alpha[1] || alpha[2];

  const roman = line.match(ROMAN_PATTERN);
  if (roman) return roman[1].toLowerCase();

  return "";
}
