import { Scale } from "lucide-react";
import { nurembergCrimeCharges } from "@/data/nurembergTrials";
import { SourceBadge } from "./source-badge";
import { NurembergSectionShell } from "./nuremberg-section-shell";

export function NurembergCrimesSection() {
  return (
    <NurembergSectionShell
      eyebrow="Acusacoes"
      title="Crimes julgados"
      description="A Carta do Tribunal Militar Internacional organizou as acusacoes em categorias juridicas que deram base ao julgamento principal."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {nurembergCrimeCharges.map((charge) => (
          <article key={charge.title} className="border border-white/10 bg-white/[0.04] p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 place-items-center border border-memorial-gold/60 text-memorial-gold">
                <Scale size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-2xl text-memorial-ivory">{charge.title}</h3>
                <p className="mt-3 leading-7 text-memorial-mist">{charge.description}</p>
              </div>
            </div>
            <div className="mt-5">
              <SourceBadge sourceName="Carta do Tribunal Militar Internacional" url={charge.sourceUrl} tone="dark" />
            </div>
          </article>
        ))}
      </div>
    </NurembergSectionShell>
  );
}
