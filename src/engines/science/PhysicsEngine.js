import { block } from "@/modules/blocks/factory";
import { closingExamBlocks, modelIntro } from "@/engines/shared/modelAnswer";

export function solvePhysicsQuestion(text, subject = "physics", profile = {}) {
  return [
    ...modelIntro(subject, profile),
    block.heading("Physics Model Answer", 3),
    block.subheading("Definition / Introduction"),
    block.paragraph("State the principle or law involved in the question in one clear line."),
    block.subheading("Formula"),
    block.formula("\\text{Quantity}=\\text{Formula based on given variables}"),
    block.subheading("Step-wise Explanation"),
    block.bulletList([
      "Write the known quantities with correct units.",
      "Select the correct law or formula.",
      "Substitute values carefully.",
      "Keep units through the calculation.",
    ]),
    block.finalAnswer("Final result with correct unit."),
    ...closingExamBlocks({
      tip: "Always write SI units beside final numerical answers.",
      mistake: "Do not mix units without conversion.",
    }),
  ];
}
