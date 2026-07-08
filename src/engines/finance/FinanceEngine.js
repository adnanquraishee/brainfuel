import { block } from "@/modules/blocks/factory";
import { closingExamBlocks, modelIntro } from "@/engines/shared/modelAnswer";

function extractNumbers(text) {
  return [...text.matchAll(/(?:[$₹])?\s*(-?\d+(?:,\d{3})*(?:\.\d+)?)(%?)/g)].map((match) => ({
    value: Number(match[1].replace(/,/g, "")),
    raw: match[0].trim(),
    isPercent: match[2] === "%",
  }));
}

export function solveFinanceQuestion(text, subject = "finance", profile = {}) {
  const lower = text.toLowerCase();
  const numbers = extractNumbers(text);

  if (lower.includes("depreciation")) {
    const cost = numbers.find((n) => !n.isPercent)?.value;
    const rate = numbers.find((n) => n.isPercent)?.value;
    if (cost && rate) {
      const depreciation = cost * (rate / 100);
      return [
        ...modelIntro(subject, profile),
        block.heading("Depreciation Calculation", 3),
        block.formula("\\text{Depreciation}=\\text{Asset Cost}\\times\\text{Depreciation Rate}"),
        block.table(["Value", "Amount"], [
          ["Asset Cost", cost.toLocaleString("en-IN")],
          ["Depreciation Rate", `${rate}%`],
        ], "Values Given"),
        block.calculation([
          `\\text{Depreciation}=${cost}\\times${rate}\\%`,
          `\\text{Depreciation}=${depreciation.toFixed(2)}`,
        ], "Substitution and Calculation"),
        block.paragraph("Interpretation: This is the amount charged as depreciation for the period at the given rate."),
        block.finalAnswer(depreciation.toFixed(2)),
        ...closingExamBlocks({
          tip: "Write the formula before substituting values; it makes numerical answers look complete and earns method marks.",
          mistake: "Do not apply the tax rate unless the question specifically asks for after-tax cash flow.",
        }),
      ];
    }
  }

  if (/\bnpv|net present value\b/i.test(text)) {
    return [
      ...modelIntro(subject, profile),
      block.heading("Net Present Value", 3),
      block.definition("Net Present Value", "Net Present Value is the difference between the present value of expected cash inflows and the present value of cash outflows."),
      block.formula("\\text{NPV}=\\sum \\frac{\\text{Cash Flow}_t}{(1+r)^t}-\\text{Initial Investment}"),
      block.bulletList([
        "A positive NPV means the project is expected to add value.",
        "A negative NPV means the project is expected to reduce value.",
        "Projects with higher positive NPV are usually preferred, assuming similar risk.",
      ]),
      block.paragraph("Interpretation: NPV helps decide whether a project will increase or decrease the value of the firm."),
      block.finalAnswer("Accept projects with positive NPV; reject projects with negative NPV."),
      ...closingExamBlocks({
        tip: "Mention the accept/reject rule whenever explaining NPV for full conceptual marks.",
        mistake: "Do not compare cash flows without discounting them to present value.",
      }),
    ];
  }

  if (/\bcash management\b/i.test(text)) {
    return [
      ...modelIntro(subject, profile),
      block.heading("Cash Management", 3),
      block.definition("Cash Management", "Cash management is the planning, monitoring, and control of cash inflows and outflows so a business has enough liquidity while avoiding idle cash."),
      block.subheading("Main Points"),
      block.bulletList([
        "Ensures timely payment of expenses and obligations.",
        "Reduces unnecessary borrowing costs.",
        "Improves short-term investment of surplus funds.",
      ]),
      block.finalAnswer("Cash management keeps the firm liquid, efficient, and financially stable."),
      ...closingExamBlocks({
        tip: "For theory answers, write the definition first and then add 3 crisp points.",
        mistake: "Do not confuse cash management with profit maximisation; it mainly deals with liquidity.",
      }),
    ];
  }

  return [
    ...modelIntro(subject, profile),
    block.heading("Accounting / Finance Model Answer", 3),
    block.subheading("Formula"),
    block.paragraph("Write the relevant formula clearly before substitution."),
    block.subheading("Values Given"),
    block.paragraph("List all amounts, rates, periods, and units visible in the question."),
    block.subheading("Working"),
    block.paragraph("Substitute values step-by-step and keep financial formatting clean."),
    block.finalAnswer("State the final answer with currency, units, or interpretation."),
    ...closingExamBlocks({
      tip: "Keep formula, substitution, calculation, and interpretation as separate notebook lines.",
    }),
  ];
}
