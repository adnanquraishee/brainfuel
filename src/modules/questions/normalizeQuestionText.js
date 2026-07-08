export function reconstructLines(raw = "") {
  return String(raw)
    .replace(/\r/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(
      /\s+(?=(?:Q(?:uestion)?\.?\s*)?\d{1,2}(?:\s*[\).:-]|\s+)(?:calculate|compute|find|determine|evaluate|solve|define|explain|describe|discuss|prove|show|compare|differentiate|write|state|draw|prepare|what|why|how)\b)/gi,
      "\n",
    )
    .replace(
      /\s+(?=Question\s+\d{1,3}(?:\s*[\).:-]|\s+)(?:calculate|compute|find|determine|evaluate|solve|define|explain|describe|discuss|prove|show|compare|differentiate|write|state|draw|prepare|what|why|how)\b)/gi,
      "\n",
    )
    .replace(/[ \t]+/g, " ")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function normalizeQuestionText(lines = []) {
  return lines
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function stripQuestionMarker(line = "") {
  return line
    .replace(/^\s*(?:Q(?:uestion)?\.?\s*)?(\d{1,3})(?:\s*[\).:-]|\s+)\s*/i, "")
    .replace(/^\s*(?:Question\s+)(\d{1,3})(?:\s*[\).:-]|\s+)\s*/i, "")
    .trim();
}
