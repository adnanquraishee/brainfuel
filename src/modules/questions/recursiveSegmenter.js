import { segmentQuestions } from "./segmentQuestions";
import { reconstructLines } from "./normalizeQuestionText";

const MAX_RECURSION_DEPTH = 3;

function countBoundaryMarkers(text = "") {
  return reconstructLines(text).filter((line) => (
    /^\s*Q(?:uestion)?\.?\s*\d{1,3}(?:\s*[\).:-]|\s+)(?=\S)/i.test(line)
    || /^\s*Question\s+\d{1,3}(?:\s*[\).:-]|\s+)(?=\S)/i.test(line)
    || /^\s*\d{1,2}[\).:-]\s+(?:calculate|compute|find|determine|evaluate|solve|define|explain|describe|discuss|prove|show|compare|differentiate|write|state|draw|prepare|what|why|how)\b/i.test(line)
  )).length;
}

export function questionHasMultipleBoundaries(question) {
  return countBoundaryMarkers(question.questionText || question.ownText || question.text || "") > 1;
}

function linesFromQuestion(question) {
  const text = question.questionText || question.ownText || question.text || "";
  const prefixedText = question.originalNumber && !new RegExp(`^\\s*${question.originalNumber}\\b`, "i").test(text)
    ? `${question.originalNumber} ${text}`
    : text;

  return reconstructLines(prefixedText)
    .map((text, index) => ({
      text,
      lineNumber: index + 1,
      page: question.page || 1,
    }));
}

function mergePreservedData(child, parent) {
  const parentContext = parent.sharedContext
    ? {
        text: parent.sharedContext,
        appliesTo: parent.sharedContextAppliesTo || [],
      }
    : null;

  const childContext = child.sharedContext
    ? child.sharedContext
    : parentContext?.text || null;

  return {
    ...child,
    page: child.page || parent.page,
    sharedContext: childContext,
    sharedContextAppliesTo: child.sharedContextAppliesTo?.length
      ? child.sharedContextAppliesTo
      : parentContext?.appliesTo || [],
    tables: child.tables?.length ? child.tables : parent.tables || [],
    cashFlows: child.cashFlows?.length ? child.cashFlows : parent.cashFlows || [],
  };
}

function recursivelySplitQuestion(question, depth) {
  if (depth >= MAX_RECURSION_DEPTH || !questionHasMultipleBoundaries(question)) {
    return [question];
  }

  const children = segmentQuestions([{ page: question.page || 1, lines: linesFromQuestion(question) }]);
  if (children.length <= 1) return [question];

  return children
    .map((child) => mergePreservedData(child, question))
    .flatMap((child) => recursivelySplitQuestion(child, depth + 1));
}

export function recursivelySegmentQuestions(questions = []) {
  return questions.flatMap((question) => recursivelySplitQuestion(question, 0));
}
