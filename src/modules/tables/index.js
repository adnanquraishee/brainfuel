function splitTableRow(line = "") {
  return line
    .split(/\s{2,}|\t|\s*\|\s*/)
    .map((cell) => cell.trim())
    .filter(Boolean);
}

function toNumber(cell) {
  const match = String(cell).match(/-?\d+(?:,\d{3})*(?:\.\d+)?/);
  return match ? Number(match[0].replace(/,/g, "")) : null;
}

export function detectTablesFromLines(lines = []) {
  const tables = [];
  let currentRows = [];
  let startLine = null;

  function flush() {
    if (currentRows.length >= 2) {
      tables.push({
        columns: currentRows[0],
        rows: currentRows.slice(1),
        startLine,
        type: detectTableType(currentRows),
      });
    }
    currentRows = [];
    startLine = null;
  }

  lines.forEach((lineObject, index) => {
    const line = typeof lineObject === "string" ? lineObject : lineObject.text;
    const row = splitTableRow(line);
    const hasTableSignals = /\byear\b|\bcash\s*flow\b|\binflow\b|\boutflow\b|\bproject\b|\bmachine\b|\bcost\b|\brate\b/i.test(line);
    const numericCells = row.filter((cell) => toNumber(cell) !== null).length;
    const isTableRow = row.length >= 2 && (hasTableSignals || numericCells >= 2);

    if (isTableRow) {
      if (!currentRows.length) startLine = index + 1;
      currentRows.push(row);
    } else {
      flush();
    }
  });

  flush();
  return tables;
}

function detectTableType(rows) {
  const joined = rows.flat().join(" ").toLowerCase();
  if (/year|cash|project|machine|inflow|outflow/.test(joined)) return "cash-flow";
  if (/asset|depreciation|cost|rate/.test(joined)) return "financial";
  return "generic";
}

export function extractCashFlowTables(tables = []) {
  return tables
    .filter((table) => table.type === "cash-flow")
    .map((table) => {
      const years = table.columns
        .map(toNumber)
        .filter((value) => value !== null);

      return {
        years,
        cashFlows: table.rows.map((row) => row.map((cell) => {
          const numeric = toNumber(cell);
          return numeric === null ? cell : numeric;
        })),
      };
    });
}
