import { createAssignmentDocument, createQuestion, block } from "@/modules/blocks/factory";
import { scoreConfidence } from "@/modules/confidence";
import { extractAssignment } from "@/modules/extraction";
import { buildAcademicProfile } from "@/modules/questions/academicProfile";
import { preserveQuestionNumber } from "@/modules/questions";
import { detectChapter, detectSubject, detectTopic, estimateDifficulty } from "@/modules/subjects";
import { solveByQuestionType } from "@/engines/answer-types";

function assumptionBlocks(confidence, questionType) {
  if (confidence.tier === "high") return [];
  if (questionType === "numerical") {
    return [
      block.warning(confidence.assumptions.join(" ") || "Some values may be partially inferred from the question text. Calculation uses only visible values."),
    ];
  }

  return [
    block.tip(confidence.assumptions.join(" ") || "A reasonable academic assumption is used so the solution can continue."),
  ];
}

function buildQuestionContext(segment, index) {
  const question = preserveQuestionNumber(segment, index);
  const solverInput = {
    id: question.id,
    questionText: question.questionText || question.ownText || question.text,
    sharedContext: question.sharedContext,
    tables: question.tables || [],
    cashFlows: question.cashFlows || [],
    page: question.page,
  };
  const solverText = [solverInput.sharedContext, solverInput.questionText].filter(Boolean).join("\n\n");
  const subject = detectSubject(solverText);

  return {
    question,
    solverInput,
    solverText,
    subject,
    topic: detectTopic(solverText, subject),
    chapter: detectChapter(solverText, subject),
    difficulty: estimateDifficulty(solverText),
    academicProfile: buildAcademicProfile(solverText, subject),
    confidence: scoreConfidence(solverText),
  };
}

function solveLocally(context) {
  return [
    ...assumptionBlocks(context.confidence, context.academicProfile.questionType),
    ...solveByQuestionType(context.solverText, context.subject, context.academicProfile, context.solverInput),
  ];
}

function finalizeQuestion(context, blocks, answerEngine) {
  const { question, solverInput, subject, topic, chapter, difficulty, academicProfile, confidence } = context;
  return createQuestion({
    questionId: question.questionId,
    originalNumber: question.originalNumber,
    subject,
    topic,
    chapter,
    page: question.page,
    difficulty,
    confidence: answerEngine === "ai" ? "high" : confidence.tier,
    marks: academicProfile.marks,
    questionType: academicProfile.questionType,
    answerStyle: academicProfile.answerStyle,
    answerDepth: academicProfile.answerDepth,
    prompt: solverInput.questionText,
    sharedContext: question.sharedContext,
    tables: question.tables,
    cashFlows: question.cashFlows,
    subparts: question.subparts,
    assumptions: answerEngine === "ai" ? [] : confidence.assumptions,
    blocks: [...blocks],
    answerEngine,
  });
}

async function solveWithAi(context) {
  const response = await fetch("/api/solve-question", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      questionText: context.solverInput.questionText,
      sharedContext: context.solverInput.sharedContext,
      subject: context.subject,
      questionType: context.academicProfile.questionType,
      marks: context.academicProfile.marks,
    }),
  });
  const payload = await response.json();
  if (!response.ok || !payload.ok || !payload.blocks?.length) {
    const error = new Error(payload.error || "AI solving failed.");
    error.code = payload.code;
    throw error;
  }
  return payload.blocks;
}

function extractContexts(rawText, source) {
  const extraction = extractAssignment(rawText, source);
  if (!extraction.validation.ok) {
    throw new Error(`Parser validation failed: ${extraction.validation.errors.join(" ")}`);
  }
  return {
    extraction,
    contexts: extraction.questions.map((segment, index) => buildQuestionContext(segment, index)),
  };
}

/** Fully offline template solve (fallback path). */
export function solveAssignment(rawText, source = "text") {
  const { extraction, contexts } = extractContexts(rawText, source);
  const questions = contexts.map((context) => finalizeQuestion(context, solveLocally(context), "local"));
  return createAssignmentDocument({ source, questions, extraction: extraction.meta });
}

/**
 * AI-first solve: each question is answered by Gemini (constrained to the
 * block schema) and falls back to the local subject engines per-question.
 * onProgress({ solved, total, questionId, engine }) fires as answers land.
 */
export async function solveAssignmentSmart(rawText, source = "text", { onProgress, concurrency = 3 } = {}) {
  const { extraction, contexts } = extractContexts(rawText, source);
  const results = new Array(contexts.length);
  let solved = 0;
  let aiUnavailable = false;
  let aiError = null;

  async function solveOne(context, index) {
    let blocks = null;
    let engine = "ai";

    if (!aiUnavailable) {
      try {
        blocks = await solveWithAi(context);
      } catch (error) {
        aiError = error.message || "AI solving failed.";
        if (error.code === "NO_API_KEY" || /API key not valid|API_KEY_INVALID/i.test(aiError)) {
          aiUnavailable = true;
        }
        blocks = null;
      }
    }

    if (!blocks) {
      engine = "local";
      blocks = solveLocally(context);
    }

    results[index] = finalizeQuestion(context, blocks, engine);
    solved += 1;
    onProgress?.({ solved, total: contexts.length, questionId: context.question.questionId, engine });
  }

  const queue = contexts.map((context, index) => ({ context, index }));
  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length) {
      const next = queue.shift();
      await solveOne(next.context, next.index);
    }
  });
  await Promise.all(workers);

  const usedAi = results.some((question) => question.answerEngine === "ai");
  return {
    document: createAssignmentDocument({ source, questions: results, extraction: extraction.meta }),
    usedAi,
    aiUnavailable,
    aiError: usedAi ? null : aiError,
  };
}
