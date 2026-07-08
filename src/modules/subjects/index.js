const SUBJECT_PATTERNS = [
  ["biology", /\b(respiration|photosynthesis|cell|tissue|organism|digestion|blood|plant|animal|enzyme|hormone|glucose|aerobic|anaerobic|ncert)\b/i],
  ["finance", /\b(npv|cash flow|depreciation|revenue|cost|tax|interest|annuity|capital|investment|profit|loss|balance sheet|present value)\b/i],
  ["social-science", /\b(history|geography|civics|economics|revolution|constitution|democracy|nationalism|industrialisation|resources|map|climate|empire|movement|date|event)\b/i],
  ["math", /\b(solve|equation|differentiate|integrate|matrix|probability|algebra|factor|limit|derivative|mean|median|prove|theorem|construction|triangle|circle)\b|[=+\-*/^]/i],
  ["physics", /\b(force|velocity|acceleration|mass|energy|voltage|current|gravity|momentum|newton|circuit)\b/i],
  ["chemistry", /\b(mole|molar|reaction|acid|base|compound|electron|oxidation|chemical|equilibrium)\b/i],
  ["coding", /\b(code|program|function|algorithm|array|python|javascript|java|sql|loop|class)\b/i],
  ["english", /\b(poem|poet|author|character|theme|stanza|extract|grammar|letter|essay|notice|story|novel)\b/i],
];

export function detectSubject(text = "") {
  return SUBJECT_PATTERNS.find(([, pattern]) => pattern.test(text))?.[0] || "theory";
}

export function estimateDifficulty(text = "") {
  const length = text.length;
  const hasTable = /\n.*\s{2,}.*\n/.test(text);
  const hasMultiStep = /\b(calculate|derive|compare|evaluate|prove|explain with)\b/i.test(text);
  if (length > 600 || hasTable || hasMultiStep) return "hard";
  if (length > 180 || /\d/.test(text)) return "medium";
  return "easy";
}

export function detectTopic(text = "", subject = "theory") {
  const topicPatterns = [
    ["respiration", /\b(respiration|glucose|aerobic|anaerobic)\b/i],
    ["photosynthesis", /\b(photosynthesis|chlorophyll|stomata)\b/i],
    ["depreciation", /\b(depreciation)\b/i],
    ["net present value", /\b(npv|net present value)\b/i],
    ["cash management", /\b(cash management)\b/i],
    ["linear equation", /\b(linear equation|solve.*x)\b/i],
    ["proof", /\b(prove|theorem|hence proved)\b/i],
    ["nationalism", /\b(nationalism|freedom movement|revolution)\b/i],
  ];

  return topicPatterns.find(([, pattern]) => pattern.test(text))?.[0] || subject;
}

export function detectChapter(text = "", subject = "theory") {
  if (subject === "biology" && /\b(respiration|glucose|photosynthesis|nutrition)\b/i.test(text)) return "Life Processes";
  if (subject === "finance" && /\b(npv|cash flow|depreciation|capital)\b/i.test(text)) return "Financial Management";
  if (subject === "math" && /\b(prove|triangle|circle|construction)\b/i.test(text)) return "Geometry";
  if (subject === "social-science" && /\b(nationalism|movement|revolution)\b/i.test(text)) return "Nationalism and Modern History";
  return "";
}
