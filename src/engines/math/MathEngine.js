import { block } from "@/modules/blocks/factory";
import { closingExamBlocks, modelIntro } from "@/engines/shared/modelAnswer";

export function solveMathQuestion(text, subject = "math", profile = {}) {
  if (profile.questionType === "proof") {
    return [
      ...modelIntro(subject, profile),
      block.heading("Proof", 3),
      block.subheading("Given"),
      block.paragraph("Write the information given in the question exactly and label the diagram if required."),
      block.subheading("To Prove"),
      block.paragraph("State the result that has to be proved."),
      block.subheading("Construction"),
      block.paragraph("Add the required construction only if it is needed for the proof."),
      block.subheading("Proof"),
      block.bulletList([
        "Use the relevant theorem or property.",
        "Write each logical step on a separate line.",
        "Give reasons in brackets wherever possible.",
      ]),
      block.finalAnswer("Hence proved."),
      ...closingExamBlocks({
        tip: "In geometry proofs, every statement should have a reason; this is where most marks are awarded.",
        mistake: "Do not jump directly to the final statement without theorem references.",
      }),
    ];
  }

  const equation = text.match(/([-+*/().\d\sA-Za-z^]+=[-+*/().\d\sA-Za-z^]+)/)?.[1];
  if (equation) {
    return [
      ...modelIntro(subject, profile),
      block.heading("Step-by-Step Solution", 3),
      block.subheading("Formula / Equation"),
      block.equation(equation.replace(/\^/g, "^")),
      block.subheading("Solving"),
      block.calculation([
        "\\text{Collect like terms}",
        "\\text{Move variables to one side and constants to the other side}",
        "\\text{Simplify carefully line by line}",
      ]),
      block.finalAnswer("Final value follows from the simplified equation."),
      ...closingExamBlocks({
        tip: "Keep one operation per line so the examiner can follow the working.",
        mistake: "Avoid skipping sign changes when moving terms across the equals sign.",
      }),
    ];
  }

  return [
    ...modelIntro(subject, profile),
    block.heading("Mathematical Working", 3),
    block.subheading("Formula"),
    block.paragraph("Choose the correct formula or theorem based on the question."),
    block.subheading("Substitution"),
    block.calculation(["\\text{Given values}\\rightarrow\\text{Formula}\\rightarrow\\text{Substitution}"]),
    block.subheading("Step-by-Step Solving"),
    block.calculation(["\\text{Simplify one line at a time}", "\\text{Check signs, units, and final form}"]),
    block.finalAnswer("Answer obtained after simplification."),
    ...closingExamBlocks({
      tip: "Write formulas and substitutions separately; this improves presentation and method marks.",
    }),
  ];
}
