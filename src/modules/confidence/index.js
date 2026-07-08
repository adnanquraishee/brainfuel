export function scoreConfidence(questionText = "") {
  let score = 100;
  const assumptions = [];

  if (questionText.length < 24) {
    score -= 35;
    assumptions.push("The question text is short, so the answer uses the most likely academic interpretation.");
  }

  if (/\b(table|following|above|below|figure|diagram)\b/i.test(questionText) && !/\n/.test(questionText)) {
    score -= 25;
    assumptions.push("A referenced table or figure may be missing; visible values are used where available.");
  }

  if (/[?]$/.test(questionText) === false && !/\b(calculate|find|explain|define|solve|write|discuss|compare)\b/i.test(questionText)) {
    score -= 15;
    assumptions.push("The command word is implicit, so the response follows standard exam-answer style.");
  }

  const tier = score >= 78 ? "high" : score >= 48 ? "medium" : "low";
  return { score: Math.max(0, score), tier, assumptions };
}
