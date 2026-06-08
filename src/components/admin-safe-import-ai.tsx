"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import { AlertTriangle, Check, ExternalLink, FileUp, Save, ShieldAlert, Trash2 } from "lucide-react";
import {
  createSafeImportJob,
  getSafeImportItems,
  getSafeImportJobs,
  importSafeItemToHistoricalRecords,
  updateSafeImportItemStatus
} from "@/lib/firestore";
import {
  allowedHistoricalData,
  blockedHistoricalData,
  importSafetyRules,
  IMPORT_SAFETY_SYSTEM_PROMPT,
  suggestedHistoricalSources
} from "@/lib/ai/importSafetyRules";
import { analyzeSafeImportInput, summarizeRisk } from "@/lib/ai/safeImportAnalyzer";
import type { SafeImportItem, SafeImportJob, SafeImportRiskLevel, SafeImportSourceType } from "@/types/memorial";

const riskClasses: Record<SafeImportRiskLevel, string> = {
  SEGURO: "border-green-600 bg-green-50 text-green-800 dark:bg-green-950/40 dark:text-green-200",
  REVISAR: "border-yellow-600 bg-yellow-50 text-yellow-900 dark:bg-yellow-950/40 dark:text-yellow-200",
  BLOQUEADO: "border-red-700 bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-200"
};

type AdminSafeImportAIProps = {
  adminId: string;
};

export function AdminSafeImportAI({ adminId }: AdminSafeImportAIProps) {
  const [sourceType, setSourceType] = useState<SafeImportSourceType>("text");
  const [sourceUrl, setSourceUrl] = useState("");
  const [sourceName, setSourceName] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [content, setContent] = useState("");
  const [previewItems, setPreviewItems] = useState<SafeImportItem[]>([]);
  const [jobs, setJobs] = useState<SafeImportJob[]>([]);
  const [savedItems, setSavedItems] = useState<SafeImportItem[]>([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const riskSummary = useMemo(() => summarizeRisk(previewItems), [previewItems]);

  function updatePreviewItem(index: number, patch: Partial<SafeImportItem>) {
    setPreviewItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              ...patch,
              extractedData: patch.extractedData ? patch.extractedData : item.extractedData
            }
          : item
      )
    );
  }

  async function handleFileUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();
    setUploadedFileName(file.name);
    setSourceType(extension === "json" ? "json" : "csv");
    setContent(await file.text());
  }

  function handleAnalyze(event: FormEvent) {
    event.preventDefault();
    setStatus(null);

    const items = analyzeSafeImportInput({
      sourceType,
      sourceUrl,
      sourceName,
      content
    });

    setPreviewItems(items);
    setStatus(`${items.length} item(ns) analisado(s). Revise antes de salvar/importar.`);
  }

  async function refreshJobs() {
    const nextJobs = await getSafeImportJobs();
    setJobs(nextJobs);
    return nextJobs;
  }

  async function handleSaveJob() {
    if (!previewItems.length) {
      setStatus("Analise dados antes de salvar um job.");
      return;
    }

    setBusy(true);
    setStatus(null);

    try {
      const result = await createSafeImportJob({
        sourceType,
        sourceUrl,
        uploadedFileName,
        createdBy: adminId,
        items: previewItems
      });
      setSelectedJobId(result.id);
      await refreshJobs();
      const items = await getSafeImportItems(result.id);
      setSavedItems(items);
      setStatus("Job salvo em safe_import_jobs com itens e log de auditoria.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Nao foi possivel salvar o job.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLoadJob(jobId: string) {
    setSelectedJobId(jobId);
    setSavedItems(await getSafeImportItems(jobId));
  }

  async function handleItemAction(item: SafeImportItem, action: "approved" | "rejected" | "imported") {
    setBusy(true);
    setStatus(null);

    try {
      if (action === "imported") {
        await importSafeItemToHistoricalRecords(item, adminId);
        setStatus("Item importado para historicalRecords.");
      } else {
        await updateSafeImportItemStatus(
          item,
          action,
          adminId,
          action === "approved" ? "Item aprovado por revisao humana." : "Item rejeitado por revisao humana."
        );
        setStatus(action === "approved" ? "Item aprovado." : "Item rejeitado.");
      }

      if (selectedJobId) {
        setSavedItems(await getSafeImportItems(selectedJobId));
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Nao foi possivel executar a acao.");
    } finally {
      setBusy(false);
    }
  }

  async function handleMassImport() {
    const importable = savedItems.filter(
      (item) => item.riskLevel === "SEGURO" || (item.riskLevel === "REVISAR" && item.status === "approved")
    );

    if (!importable.length) {
      setStatus("Nenhum item seguro/aprovado para importar.");
      return;
    }

    const confirmed = window.confirm(
      `Importar ${importable.length} item(ns) para historicalRecords? Itens BLOQUEADOS e REVISAR sem aprovacao nao serao importados.`
    );

    if (!confirmed) return;

    setBusy(true);
    setStatus(null);

    try {
      for (const item of importable) {
        await importSafeItemToHistoricalRecords(item, adminId);
      }

      if (selectedJobId) {
        setSavedItems(await getSafeImportItems(selectedJobId));
      }
      setStatus(`${importable.length} item(ns) importado(s).`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Falha na importacao em massa.");
    } finally {
      setBusy(false);
    }
  }

  const tableItems = savedItems.length ? savedItems : previewItems;

  return (
    <div className="grid gap-8">
      <section className="border border-memorial-red bg-white p-6 dark:bg-white/5">
        <div className="flex gap-3">
          <ShieldAlert className="mt-1 shrink-0 text-memorial-red dark:text-memorial-gold" size={26} aria-hidden="true" />
          <div>
            <h2 className="font-heading text-3xl text-memorial-black dark:text-memorial-ivory">
              Importacao Segura com IA
            </h2>
            <p className="mt-3 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
              Esta assistente apenas analisa e classifica dados fornecidos pelo administrador. Ela nao faz scraping,
              nao burla copyright e nao publica itens sem fonte ou sem revisao quando necessario.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
        <h3 className="font-heading text-2xl text-memorial-black dark:text-memorial-ivory">Regras fixas da IA</h3>
        <p className="text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">{IMPORT_SAFETY_SYSTEM_PROMPT}</p>
        <div className="grid gap-4 lg:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-memorial-black dark:text-memorial-ivory">Regras</p>
            <ul className="mt-2 grid gap-2 text-sm text-memorial-charcoal dark:text-memorial-mist">
              {importSafetyRules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-memorial-black dark:text-memorial-ivory">Permitido</p>
            <ul className="mt-2 grid gap-2 text-sm text-memorial-charcoal dark:text-memorial-mist">
              {allowedHistoricalData.slice(0, 6).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-memorial-black dark:text-memorial-ivory">Proibido</p>
            <ul className="mt-2 grid gap-2 text-sm text-memorial-charcoal dark:text-memorial-mist">
              {blockedHistoricalData.slice(0, 6).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <form onSubmit={handleAnalyze} className="grid gap-5 border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Tipo de fonte
            <select value={sourceType} onChange={(event) => setSourceType(event.target.value as SafeImportSourceType)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15">
              <option value="text">Texto colado</option>
              <option value="url">URL publica</option>
              <option value="csv">CSV</option>
              <option value="json">JSON</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Nome da fonte
            <input value={sourceName} onChange={(event) => setSourceName(event.target.value)} placeholder="Ex.: Yad Vashem" className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist md:col-span-2">
            URL da fonte publica
            <input value={sourceUrl} onChange={(event) => setSourceUrl(event.target.value)} placeholder="https://..." className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
        </div>

        <label className="flex cursor-pointer flex-col items-center justify-center gap-3 border border-dashed border-black/25 p-6 text-center text-sm text-memorial-charcoal transition hover:border-memorial-gold dark:border-white/25 dark:text-memorial-mist">
          <FileUp className="text-memorial-red dark:text-memorial-gold" size={26} aria-hidden="true" />
          Enviar CSV ou JSON
          <input type="file" accept=".csv,.json,text/csv,application/json" onChange={handleFileUpload} className="sr-only" />
          {uploadedFileName ? <span>{uploadedFileName}</span> : null}
        </label>

        <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
          Texto historico ou conteudo do arquivo
          <textarea value={content} onChange={(event) => setContent(event.target.value)} rows={8} className="resize-none border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
        </label>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="border border-black/10 p-4 text-sm text-memorial-charcoal dark:border-white/10 dark:text-memorial-mist">
            <p className="font-semibold text-memorial-black dark:text-memorial-ivory">Fontes sugeridas</p>
            <p className="mt-2">{suggestedHistoricalSources.join(", ")}</p>
          </div>
          <div className="border border-black/10 p-4 text-sm text-memorial-charcoal dark:border-white/10 dark:text-memorial-mist">
            <p className="font-semibold text-memorial-black dark:text-memorial-ivory">Aviso etico</p>
            <p className="mt-2">
              Nao importe fotos sem licenca clara, textos integrais copiados, dados privados ou qualquer conteudo sem fonte.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="inline-flex items-center gap-2 bg-memorial-red px-5 py-3 text-sm font-semibold text-white dark:bg-memorial-gold dark:text-memorial-black">
            <AlertTriangle size={17} aria-hidden="true" />
            Analisar com IA segura
          </button>
          <button type="button" onClick={handleSaveJob} disabled={busy || !previewItems.length} className="inline-flex items-center gap-2 border border-memorial-gold px-5 py-3 text-sm font-semibold text-memorial-black disabled:cursor-not-allowed disabled:opacity-60 dark:text-memorial-ivory">
            <Save size={17} aria-hidden="true" />
            Salvar job e auditoria
          </button>
        </div>
      </form>

      {previewItems.length ? (
        <section className="grid gap-3 border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <h3 className="font-heading text-2xl text-memorial-black dark:text-memorial-ivory">Resumo de risco</h3>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="border border-black/10 px-3 py-2 dark:border-white/10">Total: {riskSummary.totalItems}</span>
            <span className="border border-green-600 px-3 py-2 text-green-700">Seguro: {riskSummary.safeItems}</span>
            <span className="border border-yellow-600 px-3 py-2 text-yellow-700">Revisar: {riskSummary.reviewItems}</span>
            <span className="border border-red-700 px-3 py-2 text-red-700">Bloqueado: {riskSummary.blockedItems}</span>
          </div>
        </section>
      ) : null}

      <section className="grid gap-4 border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <h3 className="font-heading text-3xl text-memorial-black dark:text-memorial-ivory">Dados detectados</h3>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={refreshJobs} className="border border-black/15 px-3 py-2 text-sm dark:border-white/15">
              Carregar jobs
            </button>
            {jobs.map((job) => (
              <button key={job.id} type="button" onClick={() => handleLoadJob(job.id)} className="border border-memorial-gold px-3 py-2 text-sm">
                {job.sourceType} - {job.totalItems}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-black/10 dark:border-white/10">
                <th className="px-3 py-3">Nome</th>
                <th className="px-3 py-3">Tipo</th>
                <th className="px-3 py-3">Fonte</th>
                <th className="px-3 py-3">Nivel de risco</th>
                <th className="px-3 py-3">Motivo</th>
                <th className="px-3 py-3">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {tableItems.map((item, index) => (
                <tr key={item.id} className="border-b border-black/5 align-top dark:border-white/5">
                  <td className="min-w-64 px-3 py-3">
                    {savedItems.length ? (
                      item.title
                    ) : (
                      <input
                        value={item.title}
                        onChange={(event) => updatePreviewItem(index, { title: event.target.value })}
                        className="w-full border border-black/10 bg-transparent px-2 py-2 dark:border-white/10"
                      />
                    )}
                  </td>
                  <td className="px-3 py-3">{item.type}</td>
                  <td className="min-w-56 px-3 py-3">
                    <p>{item.sourceName || "-"}</p>
                    {item.sourceUrl ? (
                      <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-memorial-red dark:text-memorial-gold">
                        Ver fonte <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    ) : null}
                  </td>
                  <td className="px-3 py-3">
                    <span className={`inline-flex border px-3 py-2 text-xs font-semibold ${riskClasses[item.riskLevel]}`}>
                      {item.riskLevel}
                    </span>
                  </td>
                  <td className="min-w-72 px-3 py-3">
                    <p>{item.riskReasons.join(", ")}</p>
                    {!savedItems.length ? (
                      <textarea
                        value={item.rewrittenSummary}
                        onChange={(event) => updatePreviewItem(index, { rewrittenSummary: event.target.value })}
                        rows={3}
                        className="mt-3 w-full resize-none border border-black/10 bg-transparent px-2 py-2 dark:border-white/10"
                      />
                    ) : null}
                  </td>
                  <td className="min-w-64 px-3 py-3">
                    {savedItems.length ? (
                      <div className="flex flex-wrap gap-2">
                        <button type="button" disabled={busy || item.riskLevel === "BLOQUEADO"} onClick={() => handleItemAction(item, "approved")} className="inline-flex items-center gap-1 border border-green-600 px-3 py-2 text-green-700 disabled:opacity-50">
                          <Check size={14} aria-hidden="true" />
                          Aprovar
                        </button>
                        <button type="button" disabled={busy} onClick={() => handleItemAction(item, "rejected")} className="inline-flex items-center gap-1 border border-red-700 px-3 py-2 text-red-700 disabled:opacity-50">
                          <Trash2 size={14} aria-hidden="true" />
                          Rejeitar
                        </button>
                        <button type="button" disabled={busy || item.riskLevel === "BLOQUEADO"} onClick={() => handleItemAction(item, "imported")} className="border border-memorial-gold px-3 py-2 disabled:opacity-50">
                          Importar
                        </button>
                      </div>
                    ) : (
                      <span className="text-memorial-charcoal dark:text-memorial-mist">Edite antes de salvar o job.</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!tableItems.length ? (
          <div className="border border-dashed border-black/20 p-8 text-center text-sm text-memorial-charcoal dark:border-white/20 dark:text-memorial-mist">
            Nenhum dado analisado ainda.
          </div>
        ) : null}

        {savedItems.length ? (
          <button type="button" onClick={handleMassImport} disabled={busy} className="inline-flex w-fit items-center gap-2 bg-memorial-red px-5 py-3 text-sm font-semibold text-white disabled:opacity-60 dark:bg-memorial-gold dark:text-memorial-black">
            Importar em massa itens seguros/aprovados
          </button>
        ) : null}

        {status ? <p className="text-sm text-memorial-charcoal dark:text-memorial-mist">{status}</p> : null}
      </section>
    </div>
  );
}
