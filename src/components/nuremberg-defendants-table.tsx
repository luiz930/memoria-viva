import { nurembergDefendants, nurembergSpecialDefendantNotes } from "@/data/nurembergTrials";
import { SourceBadge } from "./source-badge";
import { NurembergSectionShell } from "./nuremberg-section-shell";

export function NurembergDefendantsTable() {
  return (
    <NurembergSectionShell
      eyebrow="Reus"
      title="Acusados, veredictos e sentencas"
      description="A lista resume os reus julgados no processo principal, suas funcoes gerais, veredictos e penas anunciadas pelo Tribunal Militar Internacional."
    >
      <div className="hidden overflow-x-auto border border-white/10 lg:block">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead className="bg-white/[0.06] text-xs uppercase tracking-[0.14em] text-memorial-gold">
            <tr>
              <th className="border-b border-white/10 px-4 py-3">Nome</th>
              <th className="border-b border-white/10 px-4 py-3">Funcao</th>
              <th className="border-b border-white/10 px-4 py-3">Veredicto</th>
              <th className="border-b border-white/10 px-4 py-3">Sentenca</th>
              <th className="border-b border-white/10 px-4 py-3">Nota</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {nurembergDefendants.map((defendant) => (
              <tr key={defendant.name} className="align-top text-sm text-memorial-mist">
                <td className="px-4 py-4 font-semibold text-memorial-ivory">{defendant.name}</td>
                <td className="px-4 py-4 leading-6">{defendant.role}</td>
                <td className="px-4 py-4">{defendant.verdict}</td>
                <td className="px-4 py-4 text-memorial-gold">{defendant.sentence}</td>
                <td className="px-4 py-4 leading-6">{defendant.note || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 lg:hidden">
        {nurembergDefendants.map((defendant) => (
          <article key={defendant.name} className="border border-white/10 bg-white/[0.04] p-5">
            <h3 className="font-heading text-2xl text-memorial-ivory">{defendant.name}</h3>
            <p className="mt-2 text-sm leading-6 text-memorial-mist">{defendant.role}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <p className="border border-white/10 p-3 text-sm text-memorial-mist">
                <span className="block text-xs uppercase tracking-[0.14em] text-memorial-gold">Veredicto</span>
                {defendant.verdict}
              </p>
              <p className="border border-white/10 p-3 text-sm text-memorial-mist">
                <span className="block text-xs uppercase tracking-[0.14em] text-memorial-gold">Sentenca</span>
                {defendant.sentence}
              </p>
            </div>
            {defendant.note ? <p className="mt-3 text-sm leading-6 text-memorial-mist">{defendant.note}</p> : null}
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-3 border border-white/10 bg-white/[0.04] p-5 text-sm leading-7 text-memorial-mist">
        {nurembergSpecialDefendantNotes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <SourceBadge sourceName="Yale Avalon Project - sentencas" url="https://avalon.law.yale.edu/imt/10-01-46.asp" tone="dark" />
        <SourceBadge sourceName="USHMM - Nuremberg Trials" url="https://encyclopedia.ushmm.org/content/en/article/the-nuremberg-trials" tone="dark" />
      </div>
    </NurembergSectionShell>
  );
}
