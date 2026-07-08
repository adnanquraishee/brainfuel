import { detectQuestionType } from "./detectQuestionType";

const MARKS_PATTERN = /(?:\(|\[)?\s*(\d{1,2})\s*(?:marks?|m)\s*(?:\)|\])?/i;

export function detectMarksWeightage(text = "") {
  const explicitMarks = text.match(MARKS_PATTERN)?.[1];
  if (explicitMarks) return Number(explicitMarks);

  if (/\b(long answer|essay|describe in detail|explain in detail|elaborate)\b/i.test(text)) return 6;
  if (/\b(explain|describe|discuss|differentiate|compare|justify|prove)\b/i.test(text)) return 5;
  if (/\b(give reasons|state two|write any two|list|briefly explain)\b/i.test(text)) return 3;
  if (/\b(define|name|state|what is|who|when)\b/i.test(text)) return 1;
  if (text.length > 360) return 5;
  if (text.length > 140) return 3;
  return 2;
}

export function detectAnswerStyle(subject, questionType, marks) {
  if (questionType === "proof") return "proof-format";
  if (questionType === "numerical") return "stepwise-calculation";
  if (questionType === "case-study") return "case-analysis";
  if (questionType === "definition") return "direct-definition";
  if (questionType === "process" || questionType === "diagram-based") return "process-flow";
  if (questionType === "comparison") return "comparison-table";
  if (questionType === "derivation") return "derivation-format";
  if (subject === "finance") return "accounting-working";
  if (["biology", "physics", "chemistry"].includes(subject)) return marks >= 5 ? "science-long-answer" : "science-short-answer";
  if (subject === "social-science") return "chronological-points";
  if (subject === "coding") return "algorithmic-solution";
  return marks >= 5 ? "structured-long-answer" : "concise-exam-answer";
}

export function estimateAnswerDepth(marks) {
  if (marks <= 1) {
    return {
      label: "1 Mark",
      guidance: "Give a direct answer in one or two crisp lines.",
      pointTarget: 1,
    };
  }
  if (marks <= 3) {
    return {
      label: "2-3 Marks",
      guidance: "Write a brief explanation with only the scoring points.",
      pointTarget: 3,
    };
  }
  if (marks <= 5) {
    return {
      label: "5 Marks",
      guidance: "Use a complete structure with introduction, points, example or diagram cue, and conclusion.",
      pointTarget: 5,
    };
  }
  return {
    label: "Long Answer",
    guidance: "Use full academic structure with subheadings and a clear answer flow.",
    pointTarget: 7,
  };
}

export function buildAcademicProfile(text, subject) {
  const marks = detectMarksWeightage(text);
  const questionType = detectQuestionType(text);
  const answerStyle = detectAnswerStyle(subject, questionType, marks);
  const answerDepth = estimateAnswerDepth(marks);

  return {
    marks,
    questionType,
    answerStyle,
    answerDepth,
  };
}
