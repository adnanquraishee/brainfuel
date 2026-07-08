import { detectQuestionBoundary } from "./detectQuestionBoundaries";
import { detectSubparts } from "./detectSubparts";
import { extractCashFlowTables, extractTablesFromLines } from "./tableExtraction";
import { normalizeQuestionText, reconstructLines, stripQuestionMarker } from "./normalizeQuestionText";
import { createSharedContext, isSharedContextStart } from "./sharedContextParser";

function createQuestion(boundary, lines, sharedContext, page) {
  const text = normalizeQuestionText(lines);
  const contextText = sharedContext?.text || "";
  const tables = extractTablesFromLines([...reconstructLines(contextText), ...lines]);

  return {
    id: boundary.id,
    originalNumber: boundary.originalNumber,
    number: boundary.number,
    page,
    questionText: text,
    text: [contextText, text].filter(Boolean).join("\n\n"),
    ownText: text,
    sharedContext: contextText || null,
    sharedContextAppliesTo: sharedContext?.appliesTo || [],
    subparts: detectSubparts(lines),
    tables,
    cashFlows: extractCashFlowTables(tables),
  };
}

function fallbackQuestions(lines = []) {
  const text = normalizeQuestionText(lines);
  if (text.length > 1200) return [];

  return text
    .split(/\n{2,}/)
    .map((part, index) => ({
      id: `Q${index + 1}`,
      originalNumber: `Q${index + 1}`,
      number: index + 1,
      page: 1,
      questionText: part.trim(),
      text: part.trim(),
      ownText: part.trim(),
      sharedContext: null,
      subparts: detectSubparts(part.split("\n")),
      tables: extractTablesFromLines(part.split("\n")),
      cashFlows: [],
    }))
    .filter((question) => question.questionText);
}

export function segmentQuestions(raw = "") {
  const pageInputs = Array.isArray(raw)
    ? raw
    : [{ page: 1, lines: reconstructLines(raw).map((text, index) => ({ text, lineNumber: index + 1 })) }];
  const lines = pageInputs.flatMap((page) => (page.lines || []).map((line) => ({
    text: typeof line === "string" ? line : line.text,
    page: page.page || 1,
  }))).filter((line) => line.text);

  if (!lines.length) return [];

  const questions = [];
  let currentBoundary = null;
  let currentLines = [];
  let sharedContextLines = [];
  let activeSharedContext = null;
  let previousNumber = 0;
  let collectingSharedContext = false;
  let currentPage = 1;

  function closeQuestion() {
    if (!currentBoundary || !currentLines.length) return;
    questions.push(createQuestion(currentBoundary, currentLines, activeSharedContext, currentPage));
    if (activeSharedContext) {
      activeSharedContext.remaining -= 1;
      if (activeSharedContext.remaining <= 0) activeSharedContext = null;
    }
    previousNumber = currentBoundary.number;
    currentBoundary = null;
    currentLines = [];
  }

  lines.forEach((lineObject) => {
    const line = lineObject.text;
    const boundary = detectQuestionBoundary(line, previousNumber);

    if (boundary) {
      if (collectingSharedContext) {
        activeSharedContext = createSharedContext(sharedContextLines, boundary.number);
        sharedContextLines = [];
        collectingSharedContext = false;
      }

      closeQuestion();
      currentBoundary = boundary;
      currentPage = lineObject.page;
      currentLines = [stripQuestionMarker(line)];
      return;
    }

    if (!currentBoundary && isSharedContextStart(line)) {
      collectingSharedContext = true;
      sharedContextLines = [line];
      return;
    }

    if (collectingSharedContext && !currentBoundary) {
      sharedContextLines.push(line);
      return;
    }

    if (currentBoundary) {
      currentLines.push(line);
    }
  });

  closeQuestion();

  if (!questions.length) return fallbackQuestions(lines);
  return questions;
}
