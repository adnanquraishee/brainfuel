export const ACCEPTED_ASSIGNMENT_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "text/plain",
];

export function detectInputKind(file) {
  if (!file) return "text";
  if (file.type === "application/pdf") return "pdf";
  if (file.type?.startsWith("image/")) return "image";
  return "text-file";
}

export function getInputLabel(kind) {
  const labels = {
    text: "Typed Text",
    pdf: "PDF",
    image: "Image",
    "text-file": "Text File",
  };
  return labels[kind] || "Input";
}
