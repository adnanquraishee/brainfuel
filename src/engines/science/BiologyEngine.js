import { block } from "@/modules/blocks/factory";
import { closingExamBlocks, conciseConclusion, modelIntro } from "@/engines/shared/modelAnswer";

export function solveBiologyQuestion(text, subject = "biology", profile = {}) {
  const isRespiration = /\b(respiration|glucose|aerobic|anaerobic)\b/i.test(text);

  if (isRespiration) {
    return [
      ...modelIntro(subject, profile),
      block.heading("Breakdown of Glucose", 3),
      block.subheading("Definition / Introduction"),
      block.paragraph("Respiration is the process by which glucose is broken down inside cells to release energy in the form of ATP."),
      block.subheading("Explanation of Process"),
      block.paragraph("Glucose first breaks down into pyruvate in the cytoplasm. Further breakdown depends on the availability of oxygen."),
      block.subheading("Point-wise Steps"),
      block.bulletList([
        "In the cytoplasm, glucose is converted into pyruvate.",
        "In the presence of oxygen, pyruvate breaks down completely into carbon dioxide and water.",
        "In the absence of oxygen, pyruvate breaks down into ethanol and carbon dioxide in yeast, or lactic acid in muscles.",
        "Energy is released during these reactions and stored as ATP.",
      ]),
      block.keyTerms(["glucose", "pyruvate", "ATP", "aerobic respiration", "anaerobic respiration"]),
      block.diagram("Diagram / Flowchart Suggestion", [
        { id: "A", label: "Glucose" },
        { id: "B", label: "Pyruvate" },
        { id: "C", label: "Aerobic pathway" },
        { id: "D", label: "Anaerobic pathway" },
      ], [
        { from: "A", to: "B" },
        { from: "B", to: "C" },
        { from: "B", to: "D" },
      ]),
      ...conciseConclusion("Thus, glucose breakdown releases energy required for cellular activities."),
      block.finalAnswer("Glucose breaks down through aerobic or anaerobic respiration to release energy as ATP."),
      ...closingExamBlocks({
        tip: "Always draw the NCERT flowchart for full marks in respiration questions.",
        mistake: "Do not write that anaerobic respiration produces carbon dioxide and water; that is aerobic respiration.",
      }),
    ];
  }

  return [
    ...modelIntro(subject, profile),
    block.heading("Biology Model Answer", 3),
    block.subheading("Definition / Introduction"),
    block.paragraph("Begin with the biological meaning of the term or process asked in the question."),
    block.subheading("Explanation of Process"),
    block.bulletList([
      "Write the process in sequence.",
      "Use correct biological terms.",
      "Add a labelled diagram or flowchart cue where useful.",
    ]),
    block.keyTerms(["definition", "process", "function", "diagram"]),
    ...conciseConclusion("A good Biology answer is complete when the process and key terms are clearly connected."),
    ...closingExamBlocks({
      tip: "Use NCERT keywords and labelled diagrams wherever the question is process-based.",
    }),
  ];
}
