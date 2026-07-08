import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";

const LIME = "9DBF00";
const INK = "111111";
const MUTED = "555555";

function latexToPlainText(latex = "") {
  return String(latex)
    .replace(/\\text\{([^{}]*)\}/g, "$1")
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)")
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷")
    .replace(/\\pm/g, "±")
    .replace(/\\le/g, "≤")
    .replace(/\\ge/g, "≥")
    .replace(/\\ne/g, "≠")
    .replace(/\\approx/g, "≈")
    .replace(/\\sum/g, "Σ")
    .replace(/\\sqrt\{([^{}]*)\}/g, "√($1)")
    .replace(/\\left|\\right/g, "")
    .replace(/\\,|\\;|\\ /g, " ")
    .replace(/\{,\}/g, ",")
    .replace(/[{}]/g, "")
    .replace(/\\\\/g, " ")
    .replace(/\\([a-zA-Z]+)/g, "$1")
    .trim();
}

function para(text, options = {}) {
  return new Paragraph({
    spacing: { after: 140 },
    ...options.paragraph,
    children: [new TextRun({ text, size: 22, font: "Calibri", color: INK, ...options.run })],
  });
}

function labelPara(text) {
  return para(text.toUpperCase(), { run: { bold: true, size: 18, color: MUTED }, paragraph: { spacing: { before: 160, after: 80 } } });
}

function buildTable(columns = [], rows = []) {
  const border = { style: BorderStyle.SINGLE, size: 4, color: "BBBBBB" };
  const borders = { top: border, bottom: border, left: border, right: border };
  const headerRow = new TableRow({
    children: columns.map((column) =>
      new TableCell({
        borders,
        shading: { fill: "F2F7D8" },
        children: [para(String(column), { run: { bold: true } })],
      })
    ),
  });
  const bodyRows = rows.map((row) =>
    new TableRow({
      children: row.map((cell) => new TableCell({ borders, children: [para(String(cell))] })),
    })
  );
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...bodyRows],
  });
}

function blockToDocx(blockItem) {
  switch (blockItem.type) {
    case "heading":
      return [new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 220, after: 120 },
        children: [new TextRun({ text: blockItem.content, bold: true, size: 28, color: INK })],
      })];
    case "subheading":
      return [para(blockItem.content, { run: { bold: true, size: 24 }, paragraph: { spacing: { before: 160, after: 100 } } })];
    case "paragraph":
      return [para(blockItem.content)];
    case "given":
      return [
        labelPara(blockItem.title || "Given"),
        ...(blockItem.items || []).map((item) => para(`• ${item}`)),
      ];
    case "formula":
      return [labelPara(blockItem.title || "Formula"), para(latexToPlainText(blockItem.content), { run: { italics: true } })];
    case "equation":
      return [para(latexToPlainText(blockItem.content), { run: { italics: true } })];
    case "calculation":
      return [
        labelPara(blockItem.title || "Working"),
        ...(blockItem.steps || []).map((step) => para(latexToPlainText(step), { run: { font: "Consolas", size: 20 } })),
      ];
    case "table":
      return [
        ...(blockItem.title ? [labelPara(blockItem.title)] : []),
        buildTable(blockItem.columns, blockItem.rows),
        para("", { paragraph: { spacing: { after: 60 } } }),
      ];
    case "bulletList":
      return (blockItem.items || []).map((item) => para(`• ${item}`));
    case "definition":
      return [new Paragraph({
        spacing: { after: 140 },
        children: [
          new TextRun({ text: `${blockItem.term}: `, bold: true, size: 22, color: INK }),
          new TextRun({ text: blockItem.content, size: 22, color: INK }),
        ],
      })];
    case "keyTerms":
      return [
        labelPara("Key Terms"),
        ...(blockItem.items || []).map((item) => {
          const term = typeof item === "string" ? item : item.term;
          const meaning = typeof item === "string" ? "" : item.meaning;
          return para(meaning ? `• ${term} — ${meaning}` : `• ${term}`);
        }),
      ];
    case "tip":
      return [para(`Tip: ${blockItem.content}`, { run: { italics: true, color: MUTED } })];
    case "examTip":
      return [para(`Exam Tip: ${blockItem.content}`, { run: { italics: true, color: MUTED } })];
    case "commonMistake":
      return [para(`Common Mistake: ${blockItem.content}`, { run: { italics: true, color: "8A1F1F" } })];
    case "warning":
      return [para(`Note: ${blockItem.content}`, { run: { italics: true, color: "8A6A00" } })];
    case "codeBlock":
      return [
        ...(blockItem.title ? [labelPara(blockItem.title)] : []),
        ...String(blockItem.code || "").split("\n").map((line) =>
          para(line || " ", { run: { font: "Consolas", size: 18 }, paragraph: { spacing: { after: 20 } } })
        ),
      ];
    case "finalAnswer":
      return [new Paragraph({
        spacing: { before: 200, after: 240 },
        border: { left: { style: BorderStyle.SINGLE, size: 18, color: LIME } },
        indent: { left: 200 },
        children: [
          new TextRun({ text: "FINAL ANSWER  ", bold: true, size: 20, color: MUTED }),
          new TextRun({
            text: [blockItem.content, blockItem.unit].filter(Boolean).join(" "),
            bold: true,
            size: 24,
            color: INK,
          }),
        ],
      })];
    default:
      return [];
  }
}

export async function exportDocumentToDocx(assignmentDocument, filename = "brainfuel-solved-assignment.docx") {
  const children = [
    new Paragraph({
      heading: HeadingLevel.TITLE,
      spacing: { after: 120 },
      children: [new TextRun({ text: assignmentDocument.title || "Solved Assignment", bold: true, size: 44, color: INK })],
    }),
    para(`Generated by BrainFuel • ${new Date(assignmentDocument.generatedAt || Date.now()).toLocaleString()}`, {
      run: { size: 18, color: MUTED },
      paragraph: { spacing: { after: 280 } },
    }),
  ];

  for (const question of assignmentDocument.questions || []) {
    children.push(new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 320, after: 60 },
      children: [new TextRun({ text: `Question ${question.originalNumber || question.questionId}`, bold: true, size: 32, color: INK })],
    }));
    if (question.prompt) {
      children.push(para(question.prompt, { run: { italics: true, color: MUTED }, paragraph: { spacing: { after: 200 } } }));
    }
    for (const blockItem of question.blocks || []) {
      children.push(...blockToDocx(blockItem));
    }
  }

  const doc = new Document({
    sections: [{ properties: {}, children }],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
