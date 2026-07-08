export const EDUCATIONAL_BLOCK_TYPES = [
  "heading",
  "subheading",
  "paragraph",
  "given",
  "formula",
  "equation",
  "calculation",
  "table",
  "bulletList",
  "definition",
  "example",
  "quiz",
  "diagram",
  "tip",
  "examTip",
  "commonMistake",
  "keyTerms",
  "warning",
  "finalAnswer",
  "codeBlock",
  "graph",
  "flashcard",
];

export const DOCUMENT_SCHEMA_VERSION = "brainfuel.assignment.v1";

export function isEducationalBlock(block) {
  return Boolean(block && EDUCATIONAL_BLOCK_TYPES.includes(block.type));
}
