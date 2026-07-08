const TYPE_PATTERNS = [
  ["case-study", /\b(case study|caselet|based on the following|read the following|situation|scenario)\b/i],
  ["diagram-based", /\b(diagram|label|draw|flowchart|map|graph)\b/i],
  ["proof", /\b(prove|show that|hence prove|theorem|deduce that)\b/i],
  ["derivation", /\b(derive|derivation|obtain an expression|derive the formula)\b/i],
  ["numerical", /\b(calculate|compute|find the value|determine|evaluate|solve numerically|work out|cost of capital|npv|irr|present value|depreciation)\b/i],
  ["comparison", /\b(compare|differentiate|distinguish|difference between|advantages and disadvantages|merits and demerits)\b/i],
  ["definition", /\b(define|what is|meaning of|state the meaning|give the meaning)\b/i],
  ["process", /\b(explain the process|describe the process|how does|steps involved|mechanism|cycle|pathway|formation of)\b/i],
  ["short-note", /\b(write a short note|short note|briefly explain|note on)\b/i],
  ["conceptual", /\b(explain|describe|discuss|why|justify|give reasons|state reasons|elaborate)\b/i],
];

function hasCalculationSignals(text = "") {
  const numbers = (text.match(/\d+(?:,\d{3})*(?:\.\d+)?%?/g) || []).length;
  const financialRows = /\byear\s*\d|\bcash flows?\b|\binitial investment\b|\brates?\b|\bproject\s+[a-z]\b/i.test(text);
  const equation = /[A-Za-z0-9)]\s*=\s*[-+*/().\dA-Za-z]/.test(text);
  return numbers >= 2 || financialRows || equation;
}

export function detectQuestionType(text = "") {
  const normalized = String(text).trim();
  if (!normalized) return "conceptual";

  const matchedType = TYPE_PATTERNS.find(([, pattern]) => pattern.test(normalized))?.[0];

  if (matchedType === "numerical") return "numerical";
  if (matchedType && matchedType !== "definition" && hasCalculationSignals(normalized) && /\b(calculate|compute|find|determine|evaluate|solve)\b/i.test(normalized)) {
    return "numerical";
  }

  return matchedType || "conceptual";
}

export const SUPPORTED_QUESTION_TYPES = [
  "conceptual",
  "numerical",
  "proof",
  "case-study",
  "definition",
  "derivation",
  "comparison",
  "process",
  "diagram-based",
  "short-note",
];
