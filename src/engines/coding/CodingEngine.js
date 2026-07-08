import { block } from "@/modules/blocks/factory";
import { closingExamBlocks, modelIntro } from "@/engines/shared/modelAnswer";

export function solveCodingQuestion(text, subject = "coding", profile = {}) {
  return [
    ...modelIntro(subject, profile),
    block.heading("Coding Solution", 3),
    block.subheading("Input / Output"),
    block.paragraph("Define the expected input and output before writing code."),
    block.subheading("Algorithm"),
    block.bulletList([
      "Read the input.",
      "Apply the required logic step by step.",
      "Return or print the final result.",
    ]),
    block.codeBlock("javascript", "function solve(input) {\n  // Implement the required algorithm here.\n  return input;\n}", "Reference Implementation"),
    block.finalAnswer("Algorithm and implementation structure provided."),
    ...closingExamBlocks({
      tip: "Write the algorithm first in school-level answers; code becomes easier to check.",
      mistake: "Do not submit code without explaining input and output.",
    }),
  ];
}
