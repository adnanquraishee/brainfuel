export function normalizeWhitespace(value = "") {
  return String(value)
    .replace(/\r/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function normalizeNumberText(value = "") {
  return String(value)
    .replace(/\b([0-9]+)\.([0-9]+)\.([0-9]+)\b/g, "$1,$2.$3")
    .replace(/\b(\d{1,3})(\d{3})(\.\d+)?\b/g, (match, a, b, c = "") => `${a},${b}${c}`);
}

export function formatConfidenceLabel(confidence) {
  if (!confidence) return "Medium";
  return confidence[0].toUpperCase() + confidence.slice(1).toLowerCase();
}

export function downloadTextFile(filename, content, type = "application/json") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
