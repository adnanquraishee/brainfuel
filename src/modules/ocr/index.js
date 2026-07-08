import { reconstructLines } from "@/modules/questions/normalizeQuestionText";

function pageFromText(page, text = "") {
  return {
    page,
    lines: reconstructLines(text).map((line, index) => ({
      text: line,
      lineNumber: index + 1,
      bbox: null,
    })),
  };
}

export function normalizeOcrInput(input) {
  if (Array.isArray(input)) {
    return input.map((page, index) => ({
      page: page.page || index + 1,
      lines: Array.isArray(page.lines)
        ? page.lines.map((line, lineIndex) => ({
            text: typeof line === "string" ? line : line.text,
            x: typeof line === "string" ? null : line.x ?? line.bbox?.x ?? null,
            y: typeof line === "string" ? null : line.y ?? line.bbox?.y ?? null,
            lineNumber: typeof line === "string" ? lineIndex + 1 : line.lineNumber || lineIndex + 1,
            bbox: typeof line === "string" ? null : line.bbox || null,
          })).filter((line) => line.text)
        : reconstructLines(page.text || "").map((line, lineIndex) => ({
            text: line,
            lineNumber: lineIndex + 1,
            x: null,
            y: null,
            bbox: null,
          })),
    }));
  }

  if (input && typeof input === "object" && Array.isArray(input.pages)) {
    return normalizeOcrInput(input.pages);
  }

  const raw = String(input || "");
  const pageChunks = raw
    .split(/\n(?=Page\s+\d+\b)/i)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  if (pageChunks.length > 1) {
    return pageChunks.map((chunk, index) => {
      const pageMatch = chunk.match(/^Page\s+(\d+)\b/i);
      const page = pageMatch ? Number(pageMatch[1]) : index + 1;
      const text = chunk.replace(/^Page\s+\d+\b/i, "").trim();
      return pageFromText(page, text);
    });
  }

  return [pageFromText(1, raw)];
}
