import { block } from "@/modules/blocks/factory";

export function solveCaseStudyQuestion() {
  return [
    block.heading("Case Study Answer", 3),
    block.subheading("Problem"),
    block.paragraph("Identify the central issue, decision, or conflict presented in the case."),
    block.subheading("Analysis"),
    block.bulletList([
      "Extract the relevant facts from the case.",
      "Connect those facts with the correct concept or principle.",
      "Separate evidence from opinion.",
    ]),
    block.subheading("Evaluation"),
    block.paragraph("Judge the available options using the facts and the academic concept involved."),
    block.subheading("Recommendation"),
    block.paragraph("State the best action or answer clearly."),
    block.finalAnswer("The recommendation should follow logically from the case analysis."),
  ];
}
