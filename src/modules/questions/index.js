export { segmentQuestions } from "./segmentQuestions";
export { detectQuestionBoundary } from "./detectQuestionBoundaries";
export { detectSubparts } from "./detectSubparts";
export { normalizeQuestionText, reconstructLines } from "./normalizeQuestionText";
export { buildQuestionMetadata } from "./questionMetadata";

export function createStableQuestionId(index, originalNumber) {
  const safeNumber = String(originalNumber || `Q${index + 1}`).replace(/[^a-z0-9]/gi, "").toUpperCase();
  return `${safeNumber || `Q${index + 1}`}-${String(index + 1).padStart(2, "0")}`;
}

export function preserveQuestionNumber(segment, index) {
  return {
    ...segment,
    questionId: createStableQuestionId(index, segment.originalNumber),
    originalNumber: segment.originalNumber || `Q${index + 1}`,
    text: segment.text || segment.questionText || "",
  };
}
