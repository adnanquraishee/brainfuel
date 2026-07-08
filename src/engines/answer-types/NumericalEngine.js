import { block } from "@/modules/blocks/factory";

function extractNumbers(text) {
  return [...text.matchAll(/(?:[$₹])?\s*(-?\d+(?:,\d{3})*(?:\.\d+)?)(%?)/g)].map((match) => ({
    value: Number(match[1].replace(/,/g, "")),
    raw: match[0].trim(),
    isPercent: match[2] === "%",
  }));
}

function fmt(value, decimals = 2) {
  if (!Number.isFinite(value)) return "";
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function fmtLoose(value) {
  if (!Number.isFinite(value)) return "";
  return Number.isInteger(value) ? value.toLocaleString("en-IN") : fmt(value, 2);
}

function texNumber(value, decimals = 2) {
  return fmt(value, decimals).replace(/,/g, "{,}");
}

function texText(value) {
  return `\\text{${String(value).replace(/[{}]/g, "")}}`;
}

function percentRate(text) {
  const percent = extractNumbers(text).find((number) => number.isPercent);
  return percent ? percent.value / 100 : null;
}

function extractGivenItems(text, subject) {
  const numbers = extractNumbers(text);
  const items = [];

  if (subject === "finance" && /\bcost of capital|discount rate|rate\b/i.test(text)) {
    const rate = numbers.find((number) => number.isPercent);
    if (rate) items.push(`Cost of Capital / Rate = ${rate.value}%`);
  }

  if (/\binitial investment|cost\b/i.test(text)) {
    const amount = numbers.find((number) => !number.isPercent);
    if (amount) items.push(`Initial Investment / Cost = ${fmtLoose(amount.value)}`);
  }

  if (/\bdepreciation\b/i.test(text)) {
    const cost = numbers.find((number) => !number.isPercent);
    const rate = numbers.find((number) => number.isPercent);
    if (cost) items.push(`Asset Cost = ${fmtLoose(cost.value)}`);
    if (rate) items.push(`Depreciation Rate = ${rate.value}%`);
  }

  if (!items.length) {
    numbers.slice(0, 8).forEach((number, index) => {
      items.push(`Value ${index + 1} = ${number.raw}`);
    });
  }

  return items.length ? items : ["Required numerical values are not clearly visible in the question."];
}

function splitEntitySegments(text) {
  const normalized = text.replace(/[–—]/g, "-");
  const labels = [...normalized.matchAll(/\b(Project|Machine|Option|Plan)\s+([A-Z])\b/gi)];
  if (!labels.length) return [];

  return labels.map((match, index) => {
    const start = match.index;
    const end = labels[index + 1]?.index ?? normalized.length;
    return {
      label: `${match[1]} ${match[2].toUpperCase()}`,
      text: normalized.slice(start, end),
    };
  });
}

function parseCashFlows(segmentText) {
  const flows = [];
  const yearPattern = /\byear\s*(\d+)(?:\s*[-to]+\s*(\d+))?\s*(?:=|:)?\s*(?:[$₹])?\s*(-?\d+(?:,\d{3})*(?:\.\d+)?)/gi;
  for (const match of segmentText.matchAll(yearPattern)) {
    const startYear = Number(match[1]);
    const endYear = Number(match[2] || match[1]);
    const amount = Number(match[3].replace(/,/g, ""));
    for (let year = startYear; year <= endYear; year += 1) {
      flows.push({ year, amount });
    }
  }

  const initial = segmentText.match(/\b(?:initial investment|investment|cost)\s*(?:=|:|of|is)?\s*(?:[$₹])?\s*(\d+(?:,\d{3})*(?:\.\d+)?)/i);
  if (initial && !flows.some((flow) => flow.year === 0)) {
    flows.unshift({ year: 0, amount: -Number(initial[1].replace(/,/g, "")) });
  }

  return flows.sort((a, b) => a.year - b.year);
}

function npvForFlows(flows, rate) {
  return flows.map((flow) => ({
    ...flow,
    pv: flow.amount / ((1 + rate) ** flow.year),
  }));
}

function solveNpv(text) {
  if (!/\bnpv|net present value|project selection\b/i.test(text)) return null;

  const rate = percentRate(text);
  const entities = splitEntitySegments(text)
    .map((entity) => ({ ...entity, flows: parseCashFlows(entity.text) }))
    .filter((entity) => entity.flows.length >= 2);

  if (rate == null || !entities.length) return null;

  const blocks = [
    block.heading("Project Selection using NPV", 3),
    block.given([
      `Cost of Capital = ${fmtLoose(rate * 100)}%`,
      ...entities.flatMap((entity) => entity.flows.map((flow) => `${entity.label}: Year ${flow.year} = ${fmtLoose(flow.amount)}`)),
    ]),
    block.formula("\\text{NPV}=\\sum \\frac{\\text{Cash Flow}_t}{(1+r)^t}"),
  ];

  const results = entities.map((entity) => {
    const discounted = npvForFlows(entity.flows, rate);
    const npv = discounted.reduce((total, flow) => total + flow.pv, 0);
    blocks.push(block.subheading(entity.label));
    blocks.push(block.calculation(
      discounted.map((flow) => `\\text{PV Year ${flow.year}}=\\frac{${texNumber(flow.amount)}}{(1+${rate.toFixed(2)})^{${flow.year}}}`),
      `${entity.label} Substitution`,
    ));
    blocks.push(block.calculation([
      ...discounted.map((flow) => `\\text{PV Year ${flow.year}}=${texNumber(flow.pv)}`),
      `\\text{NPV(${entity.label.replace(/\s+/g, "\\ ")})}=${discounted.map((flow) => texNumber(flow.pv)).join("+")}=${texNumber(npv)}`,
    ], `${entity.label} Step-by-Step Calculation`));
    return { label: entity.label, npv };
  });

  const best = [...results].sort((a, b) => b.npv - a.npv)[0];
  blocks.push(block.subheading("Comparison"));
  blocks.push(block.calculation(results.map((result) => `\\text{NPV(${result.label.replace(/\s+/g, "\\ ")})}=${texNumber(result.npv)}`), "NPV Comparison"));
  blocks.push(block.finalAnswer(`${best.label} should be selected because it has the higher NPV of ${fmt(best.npv)}.`));
  return blocks;
}

function solveDepreciation(text) {
  const numbers = extractNumbers(text);
  const cost = numbers.find((number) => !number.isPercent)?.value;
  const rate = numbers.find((number) => number.isPercent)?.value;
  if (!/\bdepreciation\b/i.test(text) || !cost || !rate) return null;

  const depreciation = cost * (rate / 100);
  return [
    block.heading("Depreciation Calculation", 3),
    block.given([
      `Asset Cost = ${fmtLoose(cost)}`,
      `Depreciation Rate = ${rate}%`,
    ]),
    block.formula("\\text{Depreciation}=\\text{Asset Cost}\\times\\text{Depreciation Rate}"),
    block.calculation([
      `\\text{Depreciation}=${texNumber(cost)}\\times\\frac{${rate}}{100}`,
    ], "Substitution"),
    block.calculation([
      `\\text{Depreciation}=${texNumber(cost)}\\times${(rate / 100).toFixed(4)}`,
      `\\text{Depreciation}=${texNumber(depreciation)}`,
    ], "Step-by-Step Calculation"),
    block.finalAnswer(`Depreciation = ${fmt(depreciation)}`),
  ];
}

function solveIrr(text) {
  if (!/\birr|internal rate of return\b/i.test(text)) return null;

  const entities = splitEntitySegments(text);
  if (!entities.length) return null;

  const blocks = [block.heading("Internal Rate of Return", 3)];
  const answers = [];

  entities.forEach((entity) => {
    const numbers = extractNumbers(entity.text).filter((number) => !number.isPercent).map((number) => number.value);
    const initialMatch = entity.text.match(/\b(?:initial investment|investment|cost)\s*(?:=|:|of|is)?\s*(?:[$₹])?\s*(\d+(?:,\d{3})*(?:\.\d+)?)/i);
    const initial = initialMatch ? Number(initialMatch[1].replace(/,/g, "")) : numbers[0];
    const futureMatch = entity.text.match(/\b(?:cash inflow|cash flow|inflow)\s*(?:in\s*)?year\s*(\d+)\s*(?:=|:|of|is)?\s*(?:[$₹])?\s*(\d+(?:,\d{3})*(?:\.\d+)?)/i);
    const annualMatch = entity.text.match(/\bannual\s+(?:cash inflow|cash flow|inflow)\s*(?:=|:|of|is)?\s*(?:[$₹])?\s*(\d+(?:,\d{3})*(?:\.\d+)?)/i);
    const years = Number((entity.text.match(/\b(?:for|in)\s*(\d+)\s*years?\b/i) || futureMatch || [])[1] || 4);

    blocks.push(block.subheading(entity.label));

    if (initial && futureMatch) {
      const year = Number(futureMatch[1]);
      const future = Number(futureMatch[2].replace(/,/g, ""));
      const irr = (future / initial) ** (1 / year) - 1;
      answers.push(`${entity.label}: IRR ≈ ${fmt(irr * 100)}%`);
      blocks.push(block.given([
        `Initial Investment = ${fmtLoose(initial)}`,
        `Cash Inflow in Year ${year} = ${fmtLoose(future)}`,
      ]));
      blocks.push(block.formula("\\text{NPV}=0\\text{ at IRR}"));
      blocks.push(block.calculation([
        `\\frac{${texNumber(future)}}{(1+r)^${year}}=${texNumber(initial)}`,
      ], `${entity.label} Substitution`));
      blocks.push(block.calculation([
        `(1+r)^${year}=\\frac{${texNumber(future)}}{${texNumber(initial)}}`,
        `(1+r)^${year}=${(future / initial).toFixed(4)}`,
        `1+r=(${(future / initial).toFixed(4)})^{1/${year}}`,
        `1+r=${(1 + irr).toFixed(4)}`,
        `r=${irr.toFixed(4)}`,
        `\\text{IRR(${entity.label.replace(/\s+/g, "\\ ")})}\\approx${fmt(irr * 100)}\\%`,
      ], `${entity.label} Step-by-Step Calculation`));
      return;
    }

    if (initial && annualMatch) {
      const annual = Number(annualMatch[1].replace(/,/g, ""));
      const irr = solveAnnuityIrr(initial, annual, years);
      answers.push(`${entity.label}: IRR ≈ ${fmt(irr * 100)}%`);
      blocks.push(block.given([
        `Initial Investment = ${fmtLoose(initial)}`,
        `Annual Cash Inflow = ${fmtLoose(annual)}`,
        `Life = ${years} years`,
      ]));
      blocks.push(block.formula("\\text{Initial Investment}=\\sum_{t=1}^{n}\\frac{\\text{Annual Cash Inflow}}{(1+r)^t}"));
      blocks.push(block.calculation([
        `${texNumber(initial)}=\\frac{${texNumber(annual)}}{(1+r)^1}+\\frac{${texNumber(annual)}}{(1+r)^2}+\\frac{${texNumber(annual)}}{(1+r)^3}+\\frac{${texNumber(annual)}}{(1+r)^4}`,
      ], `${entity.label} Substitution`));
      blocks.push(block.calculation([
        `\\text{At }r=${fmt(irr * 100)}\\%,\\ \\text{PV of inflows}\\approx${texNumber(initial)}`,
        `\\text{IRR(${entity.label.replace(/\s+/g, "\\ ")})}\\approx${fmt(irr * 100)}\\%`,
      ], `${entity.label} Step-by-Step Calculation`));
    }
  });

  if (!answers.length) return null;
  const best = answers
    .map((answer) => ({ answer, rate: Number(answer.match(/([\d.]+)%/)?.[1] || 0) }))
    .sort((a, b) => b.rate - a.rate)[0];
  blocks.push(block.finalAnswer(`${answers.join("; ")}. Therefore, ${best.answer.split(":")[0]} has the higher IRR.`));
  return blocks;
}

function solveAnnuityIrr(initial, annual, years) {
  let low = 0;
  let high = 1;
  for (let index = 0; index < 80; index += 1) {
    const mid = (low + high) / 2;
    const pv = Array.from({ length: years }, (_, itemIndex) => annual / ((1 + mid) ** (itemIndex + 1)))
      .reduce((total, value) => total + value, 0);
    if (pv > initial) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

function solveLinearEquation(text) {
  const compact = text.replace(/\s+/g, "");
  const match = compact.match(/([+-]?\d*)x([+-]\d+)?=([+-]?\d+)/i);
  if (!match) return null;

  const coefficient = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : Number(match[1]);
  const constant = Number(match[2] || 0);
  const rhs = Number(match[3]);
  if (!coefficient) return null;
  const moved = rhs - constant;
  const x = moved / coefficient;

  return [
    block.heading("Linear Equation", 3),
    block.given([`Equation = ${match[0]}`]),
    block.formula("\\text{Move constants to RHS and divide by coefficient of }x"),
    block.calculation([
      `${coefficient}x${constant >= 0 ? "+" : ""}${constant}=${rhs}`,
    ], "Substitution"),
    block.calculation([
      `${coefficient}x=${rhs}${constant >= 0 ? "-" : "+"}${Math.abs(constant)}`,
      `${coefficient}x=${moved}`,
      `x=\\frac{${moved}}{${coefficient}}`,
      `x=${x}`,
    ], "Step-by-Step Calculation"),
    block.finalAnswer(`x = ${fmtLoose(x)}`),
  ];
}

export function solveNumericalQuestion(text, subject = "math") {
  const specialSolution = solveIrr(text) || solveNpv(text) || solveDepreciation(text) || solveLinearEquation(text);
  if (specialSolution) return specialSolution;

  return [
    block.heading("Numerical Solution", 3),
    block.given(extractGivenItems(text, subject)),
    block.warning("The complete numerical relationship is not visible in this question block, so no fake calculation has been generated."),
    block.finalAnswer("Full numerical data or the missing formula relation is required to compute the final value exactly."),
  ];
}
