import { block } from "@/modules/blocks/factory";

export function solveProofQuestion() {
  return [
    block.heading("Proof", 3),
    block.subheading("Given"),
    block.paragraph("Write the given facts, measurements, equations, or diagram information exactly as stated."),
    block.subheading("To Prove"),
    block.paragraph("State the result that must be proved."),
    block.subheading("Construction"),
    block.paragraph("Add the required construction only if needed for the proof."),
    block.subheading("Proof"),
    block.bulletList([
      "Use the relevant theorem, identity, or property.",
      "Write each logical step separately.",
      "Mention reasons in brackets wherever applicable.",
      "Arrive at the required statement without skipping the key step.",
    ]),
    block.finalAnswer("Hence proved."),
  ];
}
