import { NextResponse } from "next/server";
import { AI_MODEL, getAiClient } from "@/lib/ai/client";

const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;
const ALLOWED_MIME_PREFIXES = ["image/", "text/"];
const ALLOWED_MIME_TYPES = ["application/pdf"];

async function extractWithGeminiVision(buffer, mimeType) {
  const ai = getAiClient();
  if (!ai) {
    return {
      text: "",
      warning: "OCR fallback requires AI_API_KEY (or GEMINI_API_KEY). Paste the visible assignment text to solve it now.",
    };
  }

  const response = await ai.models.generateContent({
    model: AI_MODEL,
    contents: [
      {
        role: "user",
        parts: [
          {
            text: "Extract all assignment questions from this file. Preserve numbering, tables, equations, and line breaks. Return plain text only.",
          },
          {
            inlineData: {
              mimeType,
              data: buffer.toString("base64"),
            },
          },
        ],
      },
    ],
  });

  return { text: response.text || "", warning: "" };
}

export async function POST(request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data") && !contentType.includes("application/x-www-form-urlencoded")) {
      return NextResponse.json({ ok: false, error: "Upload a file using multipart form data." }, { status: 400 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ ok: false, error: "No file uploaded." }, { status: 400 });
    }

    const mimeType = file.type || "application/octet-stream";
    const allowed = ALLOWED_MIME_TYPES.includes(mimeType) || ALLOWED_MIME_PREFIXES.some((prefix) => mimeType.startsWith(prefix));
    if (!allowed) {
      return NextResponse.json({ ok: false, error: "Unsupported file type. Upload a PDF, image, or text file." }, { status: 415 });
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ ok: false, error: "File is larger than 15 MB. Split the assignment or paste the text directly." }, { status: 413 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    if (mimeType === "application/pdf") {
      const result = await extractWithGeminiVision(buffer, mimeType);
      return NextResponse.json({ ok: true, kind: "pdf-ocr", ...result });
    }

    if (mimeType.startsWith("image/")) {
      const result = await extractWithGeminiVision(buffer, mimeType);
      return NextResponse.json({ ok: true, kind: "image", ...result });
    }

    return NextResponse.json({ ok: true, kind: "text-file", text: buffer.toString("utf8"), warning: "" });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error?.message || "File extraction failed." }, { status: 500 });
  }
}
