import { reconstructLines } from "@/modules/questions/normalizeQuestionText";
import { questionHasMultipleBoundaries } from "@/modules/questions/recursiveSegmenter";

function countQuestionBoundarySignals(text = "") {
  return reconstructLines(text).filter((line) => (
    /^\s*(?:Q(?:uestion)?\.?\s*)?\d{1,2}[\).:-]?\s+(?:calculate|compute|find|determine|evaluate|solve|define|explain|describe|discuss|prove|show|compare|differentiate|write|state|draw|prepare|what|why|how)\b/i.test(line)
    || /^\s*Question\s+\d{1,2}\b/i.test(line)
  )).length;
}

export function validateParsedQuestions({ questions = [], cleanedText = "", pages = [] }) {
  const boundarySignals = countQuestionBoundarySignals(cleanedText);
  const activePages = pages.filter((page) => !page.duplicate && (page.lines || []).length).length;
  const errors = [];

  if (!questions.length && boundarySignals > 0) {
    errors.push("Question boundary markers were detected, but no structured questions were produced.");
  }

  if (!questions.length && activePages > 1) {
    errors.push("Multi-page document produced zero structured questions.");
  }

  if (questions.length === 1 && (boundarySignals > 1 || activePages > 1)) {
    errors.push("Parser collapsed a multi-question or multi-page document into one question.");
  }

  const mergedQuestion = questions.find((question) => questionHasMultipleBoundaries(question));
  if (mergedQuestion) {
    errors.push(`${mergedQuestion.id} still contains multiple question boundary markers.`);
  }

  const fakeHighId = questions.find((question) => question.number > 100);
  if (fakeHighId) {
    errors.push(`${fakeHighId.id} looks like a numeric value was mistaken for a question id.`);
  }

  return {
    ok: errors.length === 0,
    errors,
    boundarySignals,
    activePages,
  };
}
