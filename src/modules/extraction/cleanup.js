import { normalizeWhitespace } from "../formatting";

const OCR_CONFUSIONS = [
  [/\bO(?=\d)/g, "0"],
  [/\bl(?=\d)/g, "1"],
  [/(\d)\s*%\s*/g, "$1% "],
  [/[“”]/g, '"'],
  [/[‘’]/g, "'"],
  [/[–—]/g, "-"],
];

export function cleanExtractedText(raw = "") {
  let text = normalizeWhitespace(raw);
  OCR_CONFUSIONS.forEach(([pattern, replacement]) => {
    text = text.replace(pattern, replacement);
  });
  return normalizeWhitespace(text);
}
