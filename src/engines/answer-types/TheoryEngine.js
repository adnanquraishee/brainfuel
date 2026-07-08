import { block } from "@/modules/blocks/factory";

export function solveTheoryQuestionByType(text, subject = "theory", profile = {}) {
  if (profile.questionType === "comparison") {
    return [
      block.heading("Comparison", 3),
      block.subheading("Introduction"),
      block.paragraph("Introduce both terms or ideas in one concise sentence."),
      block.table(["Basis", "First Point", "Second Point"], [
        ["Meaning", "Write the first concept clearly.", "Write the second concept clearly."],
        ["Feature", "Mention a scoring feature.", "Mention the contrasting feature."],
        ["Example", "Add a relevant example.", "Add a relevant example."],
      ], "Point-wise Difference"),
      block.finalAnswer("The comparison should clearly show the difference on fixed bases."),
    ];
  }

  if (profile.questionType === "derivation") {
    return [
      block.heading("Derivation", 3),
      block.subheading("Given / Assumption"),
      block.paragraph("State the starting relation or assumption."),
      block.subheading("Derivation Steps"),
      block.calculation([
        "\\text{Start from the standard relation}",
        "\\text{Substitute the known terms}",
        "\\text{Rearrange step by step}",
        "\\text{Obtain the required expression}",
      ]),
      block.finalAnswer("Required expression derived."),
    ];
  }

  if (profile.questionType === "short-note") {
    return [
      block.heading("Short Note", 3),
      block.paragraph("Write the central idea directly in the first line."),
      block.bulletList([
        "Add 2-3 scoring points.",
        "Use subject keywords.",
        "End with a concise concluding line.",
      ]),
      block.finalAnswer("Short note completed in exam format."),
    ];
  }

  return [
    block.heading(`${subject} Answer`, 3),
    block.subheading("Introduction"),
    block.paragraph("Begin with a direct statement that answers the question."),
    block.subheading("Explanation"),
    block.paragraph("Explain the idea in clear academic language without unnecessary storytelling."),
    block.subheading("Key Points"),
    block.bulletList([
      "Write the most important scoring point first.",
      "Add supporting points in a logical order.",
      "Use exact subject keywords wherever possible.",
    ]),
    block.subheading("Conclusion"),
    block.paragraph("Close by linking the explanation back to the question."),
    block.finalAnswer("Answer written in structured exam style."),
  ];
}
