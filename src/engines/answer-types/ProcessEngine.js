import { block } from "@/modules/blocks/factory";

export function solveProcessQuestion(text, subject = "science") {
  const respiration = /\b(respiration|glucose|aerobic|anaerobic)\b/i.test(text);

  if (respiration) {
    return [
      block.heading("Breakdown of Glucose", 3),
      block.definition("Respiration", "Respiration is the process by which glucose is broken down inside cells to release energy in the form of ATP."),
      block.subheading("Process Flow"),
      block.bulletList([
        "Glucose breaks down into pyruvate in the cytoplasm.",
        "With oxygen, pyruvate breaks down into carbon dioxide and water.",
        "Without oxygen, pyruvate forms ethanol and carbon dioxide in yeast or lactic acid in muscles.",
        "Energy released is stored as ATP.",
      ]),
      block.diagram("Diagram Suggestion", [
        { id: "A", label: "Glucose" },
        { id: "B", label: "Pyruvate" },
        { id: "C", label: "Aerobic pathway" },
        { id: "D", label: "Anaerobic pathway" },
      ], [
        { from: "A", to: "B" },
        { from: "B", to: "C" },
        { from: "B", to: "D" },
      ]),
      block.finalAnswer("Glucose breakdown releases energy through aerobic or anaerobic respiration."),
    ];
  }

  return [
    block.heading("Process Explanation", 3),
    block.definition("Process", `The ${subject} process should be introduced in one precise line.`),
    block.subheading("Process Flow"),
    block.bulletList([
      "Write the starting point of the process.",
      "Explain the major steps in order.",
      "Mention the final product, result, or effect.",
    ]),
    block.diagram("Diagram Suggestion", [
      { id: "A", label: "Start" },
      { id: "B", label: "Main steps" },
      { id: "C", label: "Result" },
    ], [
      { from: "A", to: "B" },
      { from: "B", to: "C" },
    ]),
    block.finalAnswer("The process is complete when the steps and final outcome are clearly stated."),
  ];
}
