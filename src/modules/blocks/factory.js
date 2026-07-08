import { DOCUMENT_SCHEMA_VERSION } from "./schema";

const compact = (items = []) => items.filter(Boolean);

export const block = {
  heading: (content, level = 2) => ({ type: "heading", content, level }),
  subheading: (content) => ({ type: "subheading", content }),
  paragraph: (content) => ({ type: "paragraph", content }),
  given: (items, title = "Given") => ({ type: "given", title, items: Array.isArray(items) ? compact(items) : [items].filter(Boolean) }),
  formula: (content, title = "Formula") => ({ type: "formula", title, content }),
  equation: (content, label = "") => ({ type: "equation", label, content }),
  calculation: (steps, title = "Working") => ({ type: "calculation", title, steps: compact(steps) }),
  table: (columns, rows, title = "") => ({ type: "table", title, columns, rows }),
  bulletList: (items) => ({ type: "bulletList", items: compact(items) }),
  definition: (term, content) => ({ type: "definition", term, content }),
  example: (title, blocks) => ({ type: "example", title, blocks: compact(blocks) }),
  quiz: (title, questions) => ({ type: "quiz", title, questions: compact(questions) }),
  diagram: (title, nodes = [], edges = []) => ({ type: "diagram", title, nodes, edges }),
  tip: (content) => ({ type: "tip", content }),
  examTip: (content) => ({ type: "examTip", content }),
  commonMistake: (content) => ({ type: "commonMistake", content }),
  keyTerms: (items) => ({ type: "keyTerms", items: compact(items) }),
  warning: (content) => ({ type: "warning", content }),
  finalAnswer: (content, unit = "") => ({ type: "finalAnswer", content, unit }),
  codeBlock: (language, code, title = "") => ({ type: "codeBlock", language, code, title }),
  graph: (title, series = [], xLabel = "", yLabel = "") => ({ type: "graph", title, series, xLabel, yLabel }),
  flashcard: (front, back) => ({ type: "flashcard", front, back }),
};

export function createQuestion({
  questionId,
  originalNumber,
  subject,
  topic = "",
  chapter = "",
  difficulty,
  confidence,
  marks,
  questionType,
  answerStyle,
  answerDepth,
  prompt,
  sharedContext = null,
  tables = [],
  cashFlows = [],
  subparts = [],
  assumptions = [],
  blocks = [],
}) {
  return {
    questionId,
    originalNumber,
    subject,
    topic,
    chapter,
    difficulty,
    confidence,
    marks,
    questionType,
    answerStyle,
    answerDepth,
    prompt,
    sharedContext,
    tables,
    cashFlows,
    subparts,
    assumptions,
    blocks: compact(blocks),
  };
}

export function createAssignmentDocument({ title = "Solved Assignment", source = "text", questions = [], extraction = {} }) {
  return {
    schemaVersion: DOCUMENT_SCHEMA_VERSION,
    product: "assignment-solver",
    title,
    source,
    generatedAt: new Date().toISOString(),
    extraction,
    questions,
  };
}
