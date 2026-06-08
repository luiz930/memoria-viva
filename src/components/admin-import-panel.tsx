"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import { AlertTriangle, FileDown, FileUp, Save } from "lucide-react";
import {
  getHistoricalRecords,
  importHistoricalRecords,
  upsertHistoricalRecord,
  validateHistoricalRecord
} from "@/lib/firestore";
import type { HistoricalRecord, HistoricalRecordDraft, HistoricalRecordType, PersecutedGroup } from "@/types/memorial";

const groups: PersecutedGroup[] = [
  "Judeus",
  "Roma e Sinti",
  "Pessoas com deficiencia",
  "Homossexuais",
  "Prisioneiros politicos",
  "Testemunhas de Jeova",
  "Prisioneiros de guerra sovieticos",
  "Outros grupos perseguidos"
];

const initialManualRecord: HistoricalRecordDraft = {
  fullName: "",
  birthDate: "",
  birthPlace: "",
  deathDate: "",
  deathPlace: "",
  persecutedGroup: "Judeus",
  shortBio: "",
  sourceName: "",
  sourceUrl: "",
  photoUrl: "",
  recordType: "victim",
  isVerified: true,
  importMethod: "manual"
};

const csvHeaders = [
  "fullName",
  "birthDate",
  "birthPlace",
  "deathDate",
  "deathPlace",
  "persecutedGroup",
  "shortBio",
  "sourceName",
  "sourceUrl",
  "photoUrl",
  "recordType",
  "isVerified"
];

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

function parseCsv(text: string): HistoricalRecordDraft[] {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (!lines.length) {
    return [];
  }

  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    const row = Object.fromEntries(headers.map((header, index) => [header, values[index] || ""]));

    return {
      fullName: row.fullName || "",
      birthDate: row.birthDate || "",
      birthPlace: row.birthPlace || "",
      deathDate: row.deathDate || "",
      deathPlace: row.deathPlace || "",
      persecutedGroup: (row.persecutedGroup || "Judeus") as PersecutedGroup,
      shortBio: row.shortBio || "",
      sourceName: row.sourceName || "",
      sourceUrl: row.sourceUrl || "",
      photoUrl: row.photoUrl || "",
      recordType: (row.recordType || "victim") as HistoricalRecordType,
      isVerified: String(row.isVerified).toLowerCase() === "true",
      importMethod: "csv"
    };
  });
}

type AdminImportPanelProps = {
  initialRecords: HistoricalRecord[];
};

export function AdminImportPanel({ initialRecords }: AdminImportPanelProps) {
  const [manualRecord, setManualRecord] = useState<HistoricalRecordDraft>(initialManualRecord);
  const [existingRecords, setExistingRecords] = useState(initialRecords);
  const [csvRecords, setCsvRecords] = useState<HistoricalRecordDraft[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const manualValidation = useMemo(
    () => validateHistoricalRecord(manualRecord, existingRecords),
    [manualRecord, existingRecords]
  );

  const csvPreview = useMemo(
    () =>
      csvRecords.map((record, index) => ({
        index,
        record,
        validation: validateHistoricalRecord(record, existingRecords)
      })),
    [csvRecords, existingRecords]
  );

  function updateManualRecord(field: keyof HistoricalRecordDraft, value: string | boolean) {
    setManualRecord((current) => ({
      ...current,
      [field]: value
    }));
  }

  async function refreshExistingRecords() {
    const records = await getHistoricalRecords({ verifiedOnly: false });
    setExistingRecords(records);
    return records;
  }

  async function handleManualSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus(null);
    setSaving(true);

    try {
      const freshRecords = await refreshExistingRecords();
      const validation = validateHistoricalRecord(manualRecord, freshRecords);

      if (!validation.valid) {
        setStatus(`Nao foi possivel salvar: ${validation.errors.join(", ")}.`);
        return;
      }

      await upsertHistoricalRecord({
        ...manualRecord,
        importMethod: "manual"
      });
      setManualRecord(initialManualRecord);
      await refreshExistingRecords();
      setStatus("Registro manual salvo com fonte historica verificavel.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Nao foi possivel salvar o registro.");
    } finally {
      setSaving(false);
    }
  }

  async function handleCsvUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    const records = parseCsv(text);
    setCsvRecords(records);
    setStatus(`${records.length} linha(s) carregada(s) para revisao.`);
  }

  async function handleImportCsv() {
    setStatus(null);
    setSaving(true);

    try {
      const freshRecords = await refreshExistingRecords();
      const validRecords = csvRecords.filter((record) => validateHistoricalRecord(record, freshRecords).valid);

      if (!validRecords.length) {
        setStatus("Nenhum registro valido para importar.");
        return;
      }

      const result = await importHistoricalRecords(validRecords);
      setCsvRecords([]);
      await refreshExistingRecords();
      setStatus(`${result.imported} registro(s) valido(s) importado(s).`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Nao foi possivel importar o CSV.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-8">
      <div className="grid gap-4">
        <div className="border border-memorial-red bg-white p-5 dark:bg-white/5">
          <div className="flex gap-3">
            <AlertTriangle className="mt-1 shrink-0 text-memorial-red dark:text-memorial-gold" size={22} aria-hidden="true" />
            <p className="text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
              Antes de importar registros, verifique os termos de uso da fonte original. Algumas instituicoes
              permitem consulta publica, mas restringem redistribuicao de dados, imagens ou documentos.
            </p>
          </div>
        </div>
        <div className="border border-memorial-red bg-white p-5 dark:bg-white/5">
          <div className="flex gap-3">
            <AlertTriangle className="mt-1 shrink-0 text-memorial-red dark:text-memorial-gold" size={22} aria-hidden="true" />
            <p className="text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
              Nunca cadastre informacoes sem fonte. Este projeto deve preservar a memoria historica com
              responsabilidade.
            </p>
          </div>
        </div>
      </div>

      <section className="border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
        <h2 className="font-heading text-3xl text-memorial-black dark:text-memorial-ivory">
          Importacao de Registros Historicos
        </h2>
        <p className="mt-3 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
          A integracao automatica com bases externas esta preparada apenas como estrutura futura e permanece
          desativada. Use importacao manual ou CSV com fonte verificavel.
        </p>
      </section>

      <form onSubmit={handleManualSubmit} className="grid gap-5 border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
        <div>
          <h3 className="font-heading text-3xl text-memorial-black dark:text-memorial-ivory">Importacao manual</h3>
          <p className="mt-2 text-sm text-memorial-charcoal dark:text-memorial-mist">
            Campos de nome, grupo perseguido, fonte, URL da fonte e tipo sao obrigatorios.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Nome completo
            <input value={manualRecord.fullName} onChange={(event) => updateManualRecord("fullName", event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Grupo perseguido
            <select value={manualRecord.persecutedGroup} onChange={(event) => updateManualRecord("persecutedGroup", event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15">
              {groups.map((group) => (
                <option key={group}>{group}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Data de nascimento
            <input value={manualRecord.birthDate} onChange={(event) => updateManualRecord("birthDate", event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Local de nascimento
            <input value={manualRecord.birthPlace} onChange={(event) => updateManualRecord("birthPlace", event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Data de morte
            <input value={manualRecord.deathDate} onChange={(event) => updateManualRecord("deathDate", event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Local de morte
            <input value={manualRecord.deathPlace} onChange={(event) => updateManualRecord("deathPlace", event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Fonte
            <input value={manualRecord.sourceName} onChange={(event) => updateManualRecord("sourceName", event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            URL da fonte
            <input value={manualRecord.sourceUrl} onChange={(event) => updateManualRecord("sourceUrl", event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            URL externa da foto
            <input value={manualRecord.photoUrl} onChange={(event) => updateManualRecord("photoUrl", event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
            <span className="text-xs leading-5 text-memorial-charcoal/75 dark:text-memorial-mist">
              Sem Firebase Storage: salve aqui apenas uma URL publica permitida pela fonte original.
            </span>
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Tipo
            <select value={manualRecord.recordType} onChange={(event) => updateManualRecord("recordType", event.target.value as HistoricalRecordType)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15">
              <option value="victim">Vitima</option>
              <option value="survivor">Sobrevivente</option>
            </select>
          </label>
        </div>

        <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
          Resumo / biografia
          <textarea value={manualRecord.shortBio} onChange={(event) => updateManualRecord("shortBio", event.target.value)} rows={5} className="resize-none border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
        </label>

        {!manualValidation.valid ? (
          <p className="text-sm text-memorial-red dark:text-memorial-gold">
            Validacao: {manualValidation.errors.join(", ")}
          </p>
        ) : null}

        <button disabled={saving || !manualValidation.valid} className="inline-flex w-fit items-center gap-2 bg-memorial-red px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 dark:bg-memorial-gold dark:text-memorial-black">
          <Save size={17} aria-hidden="true" />
          Salvar registro manual
        </button>
      </form>

      <section className="grid gap-5 border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h3 className="font-heading text-3xl text-memorial-black dark:text-memorial-ivory">Importacao por CSV</h3>
            <p className="mt-2 text-sm text-memorial-charcoal dark:text-memorial-mist">
              Cabecalhos obrigatorios: {csvHeaders.join(", ")}. O campo photoUrl deve ser uma URL externa publica,
              quando a fonte permitir uso da imagem.
            </p>
          </div>
          <a href="/templates/modelo-registros-historicos.csv" download className="inline-flex w-fit items-center gap-2 border border-memorial-gold px-4 py-3 text-sm font-semibold text-memorial-black dark:text-memorial-ivory">
            <FileDown size={17} aria-hidden="true" />
            Baixar modelo CSV
          </a>
        </div>

        <label className="flex cursor-pointer flex-col items-center justify-center gap-3 border border-dashed border-black/25 p-8 text-center text-sm text-memorial-charcoal transition hover:border-memorial-gold dark:border-white/25 dark:text-memorial-mist">
          <FileUp className="text-memorial-red dark:text-memorial-gold" size={28} aria-hidden="true" />
          Enviar arquivo CSV para revisao
          <input type="file" accept=".csv,text/csv" onChange={handleCsvUpload} className="sr-only" />
        </label>

        {csvPreview.length ? (
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10">
                  <th className="px-3 py-3">Nome</th>
                  <th className="px-3 py-3">Tipo</th>
                  <th className="px-3 py-3">Grupo perseguido</th>
                  <th className="px-3 py-3">Fonte</th>
                  <th className="px-3 py-3">Status da validacao</th>
                </tr>
              </thead>
              <tbody>
                {csvPreview.map((item) => (
                  <tr key={`${item.record.fullName}-${item.index}`} className="border-b border-black/5 dark:border-white/5">
                    <td className="px-3 py-3">{item.record.fullName || "-"}</td>
                    <td className="px-3 py-3">{item.record.recordType}</td>
                    <td className="px-3 py-3">{item.record.persecutedGroup || "-"}</td>
                    <td className="px-3 py-3">{item.record.sourceName || "-"}</td>
                    <td className="px-3 py-3">
                      {item.validation.valid ? (
                        <span className="text-green-700 dark:text-green-300">Valido</span>
                      ) : (
                        <span className="text-memorial-red dark:text-memorial-gold">
                          {item.validation.errors.join(", ")}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {csvPreview.length ? (
          <button
            type="button"
            disabled={saving || !csvPreview.some((item) => item.validation.valid)}
            onClick={handleImportCsv}
            className="inline-flex w-fit items-center gap-2 bg-memorial-red px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 dark:bg-memorial-gold dark:text-memorial-black"
          >
            <FileUp size={17} aria-hidden="true" />
            Importar registros validos
          </button>
        ) : null}

        {status ? <p className="text-sm text-memorial-charcoal dark:text-memorial-mist">{status}</p> : null}
      </section>
    </div>
  );
}
