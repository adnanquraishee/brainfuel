import { cleanExtractedText } from "./cleanup";
import { segmentQuestions } from "@/modules/questions";
import { normalizeOcrInput } from "@/modules/ocr";
import { flattenReconstructedPages, reconstructDocumentPages } from "@/modules/reconstruction";
import { detectTablesFromLines } from "@/modules/tables";
import { validateParsedQuestions } from "./validateParsedQuestions";
import { recursivelySegmentQuestions } from "@/modules/questions/recursiveSegmenter";

export function extractAssignment(input, source = "text") {
  const ocrPages = normalizeOcrInput(input);
  const reconstructedPages = reconstructDocumentPages(ocrPages);
  const cleanedText = cleanExtractedText(flattenReconstructedPages(reconstructedPages));
  const questionPages = reconstructedPages.map((page) => ({
    page: page.page,
    lines: page.lines.map((line) => ({ ...line, text: cleanExtractedText(line.text) })),
  }));
  const initialQuestions = segmentQuestions(questionPages);
  const questions = recursivelySegmentQuestions(initialQuestions);
  const recoveredTables = reconstructedPages.flatMap((page) => detectTablesFromLines(page.lines).map((table) => ({ ...table, page: page.page })));
  const validation = validateParsedQuestions({ questions, cleanedText, pages: reconstructedPages });

  return {
    source,
    pages: reconstructedPages,
    cleanedText,
    questions,
    recoveredTables,
    validation,
    meta: {
      questionCount: questions.length,
      tableCount: recoveredTables.length,
      characterCount: cleanedText.length,
      pageCount: reconstructedPages.length,
      duplicatePagesRemoved: reconstructedPages.filter((page) => page.duplicate).length,
      boundarySignals: validation.boundarySignals,
    },
  };
}
