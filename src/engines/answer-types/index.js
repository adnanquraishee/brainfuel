import { solveCaseStudyQuestion } from "./CaseStudyEngine";
import { solveDefinitionQuestion } from "./DefinitionEngine";
import { solveNumericalQuestion } from "./NumericalEngine";
import { solveProcessQuestion } from "./ProcessEngine";
import { solveProofQuestion } from "./ProofEngine";
import { solveTheoryQuestionByType } from "./TheoryEngine";

const ANSWER_ENGINE_BY_TYPE = {
  numerical: solveNumericalQuestion,
  proof: solveProofQuestion,
  "case-study": solveCaseStudyQuestion,
  definition: solveDefinitionQuestion,
  process: solveProcessQuestion,
  "diagram-based": solveProcessQuestion,
  conceptual: solveTheoryQuestionByType,
  derivation: solveTheoryQuestionByType,
  comparison: solveTheoryQuestionByType,
  "short-note": solveTheoryQuestionByType,
};

export function solveByQuestionType(text, subject, profile, question = null) {
  const engine = ANSWER_ENGINE_BY_TYPE[profile.questionType] || solveTheoryQuestionByType;
  return engine(text, subject, profile, question);
}
