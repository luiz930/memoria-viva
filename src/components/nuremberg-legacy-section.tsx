import { BookOpen, ExternalLink } from "lucide-react";
import { nurembergLegacyCards, nurembergSourceLinks } from "@/data/nurembergTrials";
import { NurembergSectionShell } from "./nuremberg-section-shell";

export function NurembergLegacySection() {
  return (
    <NurembergSectionShell
      eyebrow="Legado"
      title="Impacto historico e juridico"
      description="Nuremberg nao apagou os crimes cometidos, mas criou registros publicos e precedentes que continuam relevantes para memoria, educacao historica e responsabilizacao internacional."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {nurembergLegacyCards.map((card) => (
          <article key={card.title} className="border border-white/10 bg-white/[0.04] p-5">
            <span className="grid h-10 w-10 place-items-center border border-memorial-gold/60 text-memorial-gold">
              <BookOpen size={20} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-heading text-2xl text-memorial-ivory">{card.title}</h3>
            <p className="mt-3 text-sm leading-7 text-memorial-mist">{card.description}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 border border-white/10 bg-white/[0.04] p-5">
        <h3 className="font-heading text-2xl text-memorial-ivory">Fontes consultadas</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {nurembergSourceLinks.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between gap-3 border border-white/10 px-3 py-3 text-sm text-memorial-mist transition hover:border-memorial-gold hover:text-memorial-ivory"
            >
              <span>{source.name}</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </NurembergSectionShell>
  );
}
