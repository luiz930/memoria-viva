import type {
  SafeImportCategory,
  SafeImportExtractedData,
  SafeImportItem,
  SafeImportRiskLevel,
  SafeImportSourceType
} from "@/types/memorial";

const trustedSourcePatterns = [
  "yadvashem.org",
  "ushmm.org",
  "arolsen-archives.org",
  "auschwitz.org",
  "ehri-project.eu",
  "archives.gov",
  "loc.gov",
  "wienerholocaustlibrary.org",
  "wikimedia.org",
  "commons.wikimedia.org"
];

const blockedPatterns = [
  "negacionismo",
  "holocausto nao aconteceu",
  "apologia nazista",
  "heil hitler",
  "supremacia racial",
  "conteudo privado",
  "endereco residencial",
  "prontuario",
  "dados medicos",
  "rede social",
  "facebook.com",
  "instagram.com",
  "tiktok.com",
  "x.com/"
];

const reviewPatterns = [
  "familia",
  "filho",
  "filha",
  "neto",
  "neta",
  "foto",
  "imagem",
  "copyright",
  "todos os direitos reservados",
  "licenca desconhecida",
  "documento",
  "testemunho integral"
];

type RawImportRow = Partial<SafeImportExtractedData> & {
  title?: string;
  type?: string;
  source?: string;
};

type AnalyzeInput = {
  sourceType: SafeImportSourceType;
  sourceUrl: string;
  sourceName: string;
  content: string;
};

function parseCsvLine(line: string) {
  const values: string[] = [];
  let current = "";
  let quoted = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];

    if (char === "\"" && quoted && next === "\"") {
      current += "\"";
      index += 1;
      continue;
    }

    if (char === "\"") {
      quoted = !quoted;
      continue;
    }

    if (char === "," && !quoted) {
      values.push(current.trim());
      current = "";
      continue;
    }

    current += char;
  }

  values.push(current.trim());
  return values;
}

function parseCsv(content: string): RawImportRow[] {
  const lines = content
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return Object.fromEntries(headers.map((header, index) => [header, values[index] || ""])) as RawImportRow;
  });
}

function parseJson(content: string): RawImportRow[] {
  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    if (parsed && typeof parsed === "object") {
      return [parsed];
    }
  } catch {
    return [];
  }

  return [];
}

function parseText(content: string, sourceName: string, sourceUrl: string): RawImportRow[] {
  const text = content.trim();
  if (!text) {
    return [];
  }

  const firstLine = text.split(/\r?\n/).find(Boolean) || "Registro historico a revisar";
  return [
    {
      title: firstLine.slice(0, 120),
      name: firstLine.slice(0, 120),
      sourceName,
      sourceUrl,
      summary: text.slice(0, 700)
    }
  ];
}

function normalizeCategory(value: unknown): SafeImportCategory {
  const normalized = String(value || "")
    .trim()
    .toLowerCase();

  if (normalized.includes("sobreviv")) return "sobrevivente";
  if (normalized.includes("local")) return "local historico";
  if (normalized.includes("evento")) return "evento historico";
  if (normalized.includes("document")) return "documento publico";
  return "vitima";
}

function normalizeRow(row: RawImportRow, fallbackSourceName: string, fallbackSourceUrl: string): SafeImportExtractedData {
  return {
    name: String(row.name || row.title || row["fullName" as keyof RawImportRow] || "").trim(),
    birthYear: String(row.birthYear || row["birthDate" as keyof RawImportRow] || "").trim(),
    deathYear: String(row.deathYear || row["deathDate" as keyof RawImportRow] || "").trim(),
    placeOfBirth: String(row.placeOfBirth || row["birthPlace" as keyof RawImportRow] || "").trim(),
    placeOfDeath: String(row.placeOfDeath || row["deathPlace" as keyof RawImportRow] || "").trim(),
    concentrationCamp: String(row.concentrationCamp || "").trim(),
    nationality: String(row.nationality || "").trim(),
    category: normalizeCategory(row.category || row.type || row["recordType" as keyof RawImportRow]),
    sourceName: String(row.sourceName || row.source || fallbackSourceName || "").trim(),
    sourceUrl: String(row.sourceUrl || fallbackSourceUrl || "").trim(),
    summary: String(row.summary || row["shortBio" as keyof RawImportRow] || "").trim()
  };
}

function rewriteSummary(summary: string, name: string) {
  const cleaned = summary.replace(/\s+/g, " ").trim();
  if (!cleaned) {
    return name ? `Registro historico de ${name}, preservado para fins memoriais e educativos.` : "";
  }

  const sentences = cleaned.split(/(?<=[.!?])\s+/).slice(0, 2).join(" ");
  return sentences.length > 420 ? `${sentences.slice(0, 417)}...` : sentences;
}

function sourceLooksTrusted(sourceUrl: string, sourceName: string) {
  const combined = `${sourceUrl} ${sourceName}`.toLowerCase();
  return trustedSourcePatterns.some((pattern) => combined.includes(pattern));
}

function classifyRisk(data: SafeImportExtractedData, originalText: string) {
  const reasons: string[] = [];
  let riskLevel: SafeImportRiskLevel = "SEGURO";
  const combined = `${originalText} ${data.summary} ${data.sourceName} ${data.sourceUrl}`.toLowerCase();

  if (!data.sourceName || !data.sourceUrl) {
    reasons.push("Sem fonte historica completa.");
    riskLevel = "BLOQUEADO";
  }

  if (!data.name && data.category !== "local historico" && data.category !== "evento historico" && data.category !== "documento publico") {
    reasons.push("Nome ou titulo principal ausente.");
    riskLevel = riskLevel === "BLOQUEADO" ? riskLevel : "REVISAR";
  }

  if (blockedPatterns.some((pattern) => combined.includes(pattern))) {
    reasons.push("Conteudo proibido, privado, de rede social, negacionista ou potencialmente apologetico.");
    riskLevel = "BLOQUEADO";
  }

  if (reviewPatterns.some((pattern) => combined.includes(pattern)) && riskLevel !== "BLOQUEADO") {
    reasons.push("Contem elemento que exige revisao humana, como foto, familiares, copyright ou documento.");
    riskLevel = "REVISAR";
  }

  if (!sourceLooksTrusted(data.sourceUrl, data.sourceName) && riskLevel !== "BLOQUEADO") {
    reasons.push("Fonte nao esta na lista institucional sugerida; revisar confiabilidade.");
    riskLevel = "REVISAR";
  }

  if (data.summary.length > 900 && riskLevel !== "BLOQUEADO") {
    reasons.push("Texto longo pode estar muito proximo da fonte original; revisar copyright e reescrita.");
    riskLevel = "REVISAR";
  }

  if (!reasons.length) {
    reasons.push("Fonte publica confiavel e dados historicos basicos sem alerta aparente.");
  }

  return { riskLevel, reasons };
}

function rowsFromInput(input: AnalyzeInput) {
  if (input.sourceType === "csv") {
    return parseCsv(input.content);
  }

  if (input.sourceType === "json") {
    return parseJson(input.content);
  }

  return parseText(input.content || input.sourceUrl, input.sourceName, input.sourceUrl);
}

export function analyzeSafeImportInput(input: AnalyzeInput): SafeImportItem[] {
  const rows = rowsFromInput(input);

  return rows.map((row, index) => {
    const extractedData = normalizeRow(row, input.sourceName, input.sourceUrl);
    const originalText = JSON.stringify(row);
    const { riskLevel, reasons } = classifyRisk(extractedData, originalText);
    const rewrittenSummary = rewriteSummary(extractedData.summary, extractedData.name);

    return {
      id: `preview-${Date.now()}-${index}`,
      jobId: "preview",
      type: extractedData.category,
      title: extractedData.name || row.title || `${extractedData.category} ${index + 1}`,
      extractedData,
      rewrittenSummary,
      sourceName: extractedData.sourceName,
      sourceUrl: extractedData.sourceUrl,
      riskLevel,
      riskReasons: reasons,
      status: riskLevel === "BLOQUEADO" ? "blocked" : "pending",
      approvedBy: "",
      approvedAt: "",
      createdAt: new Date().toISOString()
    };
  });
}

export function summarizeRisk(items: SafeImportItem[]) {
  return {
    totalItems: items.length,
    safeItems: items.filter((item) => item.riskLevel === "SEGURO").length,
    reviewItems: items.filter((item) => item.riskLevel === "REVISAR").length,
    blockedItems: items.filter((item) => item.riskLevel === "BLOQUEADO").length
  };
}
