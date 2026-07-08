const HEADER_FOOTER_PATTERNS = [
  /^page\s+\d+$/i,
  /^\d+\s*$/,
  /^brainfuel\b/i,
  /^confidential\b/i,
];

function normalizeLineText(line = "") {
  return String(line)
    .replace(/\s+/g, " ")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .trim();
}

function dedupeConsecutiveLines(lines) {
  const output = [];
  let previous = "";

  lines.forEach((line) => {
    const text = normalizeLineText(line.text || line);
    if (!text || text === previous) return;
    if (HEADER_FOOTER_PATTERNS.some((pattern) => pattern.test(text))) return;
    output.push({ ...line, text });
    previous = text;
  });

  return output;
}

function sortReadingOrder(lines) {
  const hasCoordinates = lines.some((line) => Number.isFinite(line.y) && Number.isFinite(line.x));
  if (!hasCoordinates) return lines;

  return [...lines].sort((a, b) => {
    const yDelta = Number(b.y || 0) - Number(a.y || 0);
    if (Math.abs(yDelta) > 3) return yDelta;
    return Number(a.x || 0) - Number(b.x || 0);
  });
}

function removeRepeatedPageBlocks(pages) {
  const seen = new Set();
  return pages.map((page) => {
    const signature = page.lines.map((line) => line.text).join("\n").slice(0, 2000);
    if (seen.has(signature)) {
      return { ...page, lines: [], duplicate: true };
    }
    seen.add(signature);
    return page;
  });
}

export function reconstructDocumentPages(ocrPages = []) {
  const reconstructed = ocrPages.map((page) => ({
    page: page.page,
    lines: dedupeConsecutiveLines(sortReadingOrder(page.lines || [])).map((line, index) => ({
      ...line,
      lineNumber: index + 1,
    })),
  }));

  return removeRepeatedPageBlocks(reconstructed);
}

export function flattenReconstructedPages(pages = []) {
  return pages
    .filter((page) => !page.duplicate)
    .map((page) => [`Page ${page.page}`, ...page.lines.map((line) => line.text)].join("\n"))
    .join("\n\n")
    .trim();
}
