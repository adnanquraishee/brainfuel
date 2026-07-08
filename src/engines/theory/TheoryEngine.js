import { block } from "@/modules/blocks/factory";
import { closingExamBlocks, conciseConclusion, modelIntro } from "@/engines/shared/modelAnswer";

export function solveTheoryQuestion(text, subject = "theory", profile = {}) {
  const isDefine = /\bdefine|what is|meaning\b/i.test(text);
  if (isDefine) {
    const term = text.replace(/^(define|what is|meaning of)\s+/i, "").replace(/[?.]$/g, "").trim();
    return [
      ...modelIntro(subject, profile),
      block.definition(term || "Key Term", `${term || "The concept"} is explained by its essential meaning, purpose, and academic use.`),
      block.subheading("Supporting Point"),
      block.paragraph("In an exam answer, state the definition first, then add one relevant point or application."),
      block.finalAnswer(`${term || "The concept"} should be defined clearly with its main purpose.`),
      ...closingExamBlocks({
        tip: "For 1-mark definitions, keep the answer direct and avoid extra explanation.",
      }),
    ];
  }

  return [
    ...modelIntro(subject, profile),
    block.heading(`${subject} Model Answer`, 3),
    block.subheading("Introduction"),
    block.paragraph("Begin with a direct statement that answers the question."),
    block.subheading("Main Explanation"),
    block.bulletList([
      "State the central idea.",
      "Explain why it matters.",
      "Add a relevant example or application.",
    ]),
    block.subheading("Supporting Points"),
    block.paragraph("Use simple, grammatically strong student language rather than overly technical wording."),
    ...conciseConclusion("A complete theory answer is concise, structured, and directly linked to the question."),
    block.finalAnswer("Write the answer in introduction, points, and conclusion format."),
    ...closingExamBlocks({
      tip: "For 5-mark theory answers, use 4-5 points with a short conclusion.",
      mistake: "Avoid writing one large paragraph; examiners scan for points.",
    }),
  ];
}
