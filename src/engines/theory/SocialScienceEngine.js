import { block } from "@/modules/blocks/factory";
import { closingExamBlocks, conciseConclusion, modelIntro } from "@/engines/shared/modelAnswer";

export function solveSocialScienceQuestion(text, subject = "social-science", profile = {}) {
  return [
    ...modelIntro(subject, profile),
    block.heading("Social Science Model Answer", 3),
    block.subheading("Introduction"),
    block.paragraph("Begin by identifying the event, concept, period, or issue asked in the question."),
    block.subheading("Point-wise Explanation"),
    block.bulletList([
      "Write points in a clear sequence.",
      "Use important dates, places, leaders, policies, or keywords where relevant.",
      "Keep the explanation chronological for history and cause-effect based for civics/economics.",
    ]),
    block.subheading("Historical / Event References"),
    block.paragraph("Add one relevant event reference or example to strengthen the answer."),
    block.keyTerms(["chronology", "dates", "keywords", "cause and effect"]),
    ...conciseConclusion("The answer should close by linking the points back to the main demand of the question."),
    ...closingExamBlocks({
      tip: "Underline dates, acts, movements, and keywords in your notebook answer.",
      mistake: "Do not mix events out of sequence in history answers.",
    }),
  ];
}
