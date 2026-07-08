import BulletListBlock from "./BulletListBlock";
import CalculationBlock from "./CalculationBlock";
import CodeBlock from "./CodeBlock";
import DefinitionBlock from "./DefinitionBlock";
import DiagramBlock from "./DiagramBlock";
import EquationBlock from "./EquationBlock";
import ExamTipBlock from "./ExamTipBlock";
import ExampleBlock from "./ExampleBlock";
import FinalAnswerBlock from "./FinalAnswerBlock";
import FlashcardBlock from "./FlashcardBlock";
import FormulaBlock from "./FormulaBlock";
import GivenBlock from "./GivenBlock";
import GraphBlock from "./GraphBlock";
import HeadingBlock from "./HeadingBlock";
import CommonMistakeBlock from "./CommonMistakeBlock";
import KeyTermsBlock from "./KeyTermsBlock";
import ParagraphBlock from "./ParagraphBlock";
import QuizBlock from "./QuizBlock";
import SubheadingBlock from "./SubheadingBlock";
import TableBlock from "./TableBlock";
import TipBlock from "./TipBlock";
import WarningBlock from "./WarningBlock";

export default function EducationBlockRenderer({ block }) {
  if (!block) return null;

  switch (block.type) {
    case "heading":
      return <HeadingBlock block={block} />;
    case "subheading":
      return <SubheadingBlock block={block} />;
    case "paragraph":
      return <ParagraphBlock block={block} />;
    case "given":
      return <GivenBlock block={block} />;
    case "formula":
      return <FormulaBlock block={block} />;
    case "equation":
      return <EquationBlock block={block} />;
    case "calculation":
      return <CalculationBlock block={block} />;
    case "table":
      return <TableBlock block={block} />;
    case "bulletList":
      return <BulletListBlock block={block} />;
    case "definition":
      return <DefinitionBlock block={block} />;
    case "example":
      return <ExampleBlock block={block} />;
    case "quiz":
      return <QuizBlock block={block} />;
    case "diagram":
      return <DiagramBlock block={block} />;
    case "tip":
      return <TipBlock block={block} />;
    case "examTip":
      return <ExamTipBlock block={block} />;
    case "commonMistake":
      return <CommonMistakeBlock block={block} />;
    case "keyTerms":
      return <KeyTermsBlock block={block} />;
    case "warning":
      return <WarningBlock block={block} />;
    case "finalAnswer":
      return <FinalAnswerBlock block={block} />;
    case "codeBlock":
      return <CodeBlock block={block} />;
    case "graph":
      return <GraphBlock block={block} />;
    case "flashcard":
      return <FlashcardBlock block={block} />;
    default:
      return null;
  }
}
