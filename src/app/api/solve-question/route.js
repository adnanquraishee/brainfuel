import { NextResponse } from "next/server";
import { AI_MODEL, getAiClient } from "@/lib/ai/client";

const MAX_QUESTION_CHARS = 24000;

const BLOCK_GUIDE = `You are BrainFuel, an expert academic solver. Solve the question COMPLETELY with real values, real reasoning, and real conclusions — never write placeholder instructions like "add a point here".

Return ONLY a JSON object: {"blocks":[...]}. Each block must be one of:
{"type":"heading","content":string,"level":3}
{"type":"subheading","content":string}
{"type":"paragraph","content":string}
{"type":"given","title":"Given","items":[string]}
{"type":"formula","title":string,"content":string}            // content = LaTeX, no $ delimiters
{"type":"equation","label":string,"content":string}           // content = LaTeX
{"type":"calculation","title":string,"steps":[string]}        // each step = LaTeX
{"type":"table","title":string,"columns":[string],"rows":[[string]]}
{"type":"bulletList","items":[string]}
{"type":"definition","term":string,"content":string}
{"type":"keyTerms","items":[{"term":string,"meaning":string}]}
{"type":"tip","content":string}
{"type":"examTip","content":string}
{"type":"commonMistake","content":string}
{"type":"warning","content":string}
{"type":"codeBlock","language":string,"code":string,"title":string}
{"type":"finalAnswer","content":string,"unit":string}

Rules:
- Numerical questions: show Given values, Formula, step-by-step Calculation in LaTeX, then finalAnswer with the computed number and unit.
- Theory questions: direct answer first, structured explanation, key points, then finalAnswer with a one-line conclusion.
- Coding questions: brief approach, codeBlock with working code, short explanation, finalAnswer.
- Always end with exactly one finalAnswer block. Use exam-appropriate depth for the marks if given.
- LaTeX only inside formula/equation/calculation blocks. Plain text everywhere else (no markdown syntax).`;

const ALLOWED_TYPES = new Set([
  "heading", "subheading", "paragraph", "given", "formula", "equation", "calculation",
  "table", "bulletList", "definition", "keyTerms", "tip", "examTip", "commonMistake",
  "warning", "codeBlock", "finalAnswer",
]);

function sanitizeBlocks(blocks) {
  if (!Array.isArray(blocks)) return [];
  return blocks
    .filter((b) => b && typeof b === "object" && ALLOWED_TYPES.has(b.type))
    .map((b) => {
      switch (b.type) {
        case "heading":
          return { type: "heading", content: String(b.content || ""), level: 3 };
        case "subheading":
        case "paragraph":
        case "tip":
        case "examTip":
        case "commonMistake":
        case "warning":
          return { type: b.type, content: String(b.content || "") };
        case "given":
          return { type: "given", title: String(b.title || "Given"), items: (b.items || []).map(String) };
        case "formula":
          return { type: "formula", title: String(b.title || "Formula"), content: String(b.content || "") };
        case "equation":
          return { type: "equation", label: String(b.label || ""), content: String(b.content || "") };
        case "calculation":
          return { type: "calculation", title: String(b.title || "Working"), steps: (b.steps || []).map(String) };
        case "table":
          return {
            type: "table",
            title: String(b.title || ""),
            columns: (b.columns || []).map(String),
            rows: (b.rows || []).filter(Array.isArray).map((row) => row.map(String)),
          };
        case "bulletList":
          return { type: "bulletList", items: (b.items || []).map(String) };
        case "definition":
          return { type: "definition", term: String(b.term || ""), content: String(b.content || "") };
        case "keyTerms":
          return {
            type: "keyTerms",
            items: (b.items || []).map((item) =>
              typeof item === "string" ? { term: item, meaning: "" } : { term: String(item?.term || ""), meaning: String(item?.meaning || "") }
            ),
          };
        case "codeBlock":
          return { type: "codeBlock", language: String(b.language || "text"), code: String(b.code || ""), title: String(b.title || "") };
        case "finalAnswer":
          return { type: "finalAnswer", content: String(b.content || ""), unit: String(b.unit || "") };
        default:
          return null;
      }
    })
    .filter(Boolean);
}

function parseJsonPayload(text) {
  const trimmed = String(text || "").trim();
  const unfenced = trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try {
    return JSON.parse(unfenced);
  } catch {
    const start = unfenced.indexOf("{");
    const end = unfenced.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(unfenced.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

export async function POST(request) {
  try {
    const ai = getAiClient();
    if (!ai) {
      return NextResponse.json(
        { ok: false, code: "NO_API_KEY", error: "AI solving requires AI_API_KEY (or GEMINI_API_KEY) in .env.local." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const questionText = String(body?.questionText || "").slice(0, MAX_QUESTION_CHARS);
    if (!questionText.trim()) {
      return NextResponse.json({ ok: false, error: "questionText is required." }, { status: 400 });
    }

    const sharedContext = String(body?.sharedContext || "").slice(0, MAX_QUESTION_CHARS);
    const meta = [
      body?.subject ? `Subject: ${body.subject}` : "",
      body?.questionType ? `Question type: ${body.questionType}` : "",
      body?.marks ? `Marks: ${body.marks}` : "",
    ].filter(Boolean).join("\n");

    const prompt = [
      meta,
      sharedContext ? `Shared context for this question:\n${sharedContext}` : "",
      `Question:\n${questionText}`,
    ].filter(Boolean).join("\n\n");

    const response = await ai.models.generateContent({
      model: AI_MODEL,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        systemInstruction: BLOCK_GUIDE,
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    const parsed = parseJsonPayload(response.text);
    const blocks = sanitizeBlocks(parsed?.blocks);

    if (!blocks.length) {
      return NextResponse.json({ ok: false, code: "EMPTY_ANSWER", error: "AI returned no valid blocks." }, { status: 502 });
    }

    return NextResponse.json({ ok: true, blocks });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error?.message || "AI solving failed." }, { status: 500 });
  }
}
