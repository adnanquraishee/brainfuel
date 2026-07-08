import { block } from "@/modules/blocks/factory";
import { closingExamBlocks, modelIntro } from "@/engines/shared/modelAnswer";

export function solveChemistryQuestion(text, subject = "chemistry", profile = {}) {
  return [
    ...modelIntro(subject, profile),
    block.heading("Chemistry Model Answer", 3),
    block.subheading("Definition / Introduction"),
    block.paragraph("Identify the compound, reaction, or concept asked in the question."),
    block.subheading("Explanation"),
    block.bulletList([
      "Write the relevant reaction or principle.",
      "Balance the equation if a chemical reaction is involved.",
      "Mention key conditions, products, or observations.",
    ]),
    block.keyTerms(["balanced equation", "reactants", "products", "conditions"]),
    block.finalAnswer("Chemistry response completed in structured exam format."),
    ...closingExamBlocks({
      tip: "For reaction-based answers, a balanced equation often carries direct marks.",
      mistake: "Do not write products without checking whether the equation is balanced.",
    }),
  ];
}
