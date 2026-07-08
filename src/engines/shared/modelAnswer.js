import { block } from "@/modules/blocks/factory";

export function modelIntro(subject, profile) {
  return [
    block.subheading("Answer Structure"),
    block.keyTerms([
      `${profile.answerDepth.label}`,
      profile.questionType,
      subject,
    ]),
  ];
}

export function closingExamBlocks({ tip, mistake }) {
  return [
    tip ? block.examTip(tip) : null,
    mistake ? block.commonMistake(mistake) : null,
  ].filter(Boolean);
}

export function conciseConclusion(content) {
  return [
    block.subheading("Conclusion"),
    block.paragraph(content),
  ];
}
