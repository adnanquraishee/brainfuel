import { block } from "@/modules/blocks/factory";

function extractTerm(text) {
  return text
    .replace(/^(define|what is|meaning of|state the meaning of|give the meaning of)\s+/i, "")
    .replace(/\(?\s*\d+\s*(marks?|m)\s*\)?/i, "")
    .replace(/[?.]$/g, "")
    .trim();
}

export function solveDefinitionQuestion(text, subject = "theory", profile = {}) {
  const term = extractTerm(text) || "Key Term";
  const needsSupport = profile.marks > 1;

  return [
    block.heading(term, 3),
    block.definition(term, `${term} means the essential concept asked in the question, written in a direct and exam-appropriate way.`),
    ...(needsSupport ? [
      block.subheading("Supporting Point"),
      block.paragraph(`In ${subject}, this term should be connected with its main purpose, use, or effect.`),
    ] : []),
    block.finalAnswer(`${term} should be defined clearly and concisely.`),
  ];
}
