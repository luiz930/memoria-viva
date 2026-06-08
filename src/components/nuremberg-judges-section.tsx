import { Gavel, Landmark } from "lucide-react";
import { nurembergJudges, nurembergProsecutors } from "@/data/nurembergTrials";
import { SourceBadge } from "./source-badge";
import { NurembergSectionShell } from "./nuremberg-section-shell";

export function NurembergJudgesSection() {
  return (
    <NurembergSectionShell
      eyebrow="Tribunal"
      title="Quem julgou e acusou"
      description="O tribunal foi composto por juizes titulares e suplentes das quatro potencias Aliadas. A acusacao tambem foi dividida entre delegacoes nacionais."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {nurembergJudges.map((bench) => (
            <article key={bench.country} className="border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center border border-memorial-gold/60 text-memorial-gold">
                  <Landmark size={18} aria-hidden="true" />
                </span>
                <h3 className="font-heading text-2xl text-memorial-ivory">{bench.country}</h3>
              </div>
              <ul className="mt-4 grid gap-3">
                {bench.members.map((member) => (
                  <li key={member.name} className="border-l border-memorial-gold/50 pl-3">
                    <strong className="block text-memorial-ivory">{member.name}</strong>
                    <span className="text-sm text-memorial-mist">{member.role}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <aside className="border border-white/10 bg-white/[0.04] p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center border border-memorial-gold/60 text-memorial-gold">
              <Gavel size={18} aria-hidden="true" />
            </span>
            <h3 className="font-heading text-2xl text-memorial-ivory">Promotores</h3>
          </div>
          <ul className="mt-4 grid gap-3">
            {nurembergProsecutors.map((prosecutor) => (
              <li key={prosecutor.country} className="border-l border-memorial-gold/50 pl-3">
                <strong className="block text-memorial-ivory">{prosecutor.country}</strong>
                <span className="text-sm leading-6 text-memorial-mist">{prosecutor.names}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <SourceBadge sourceName="Harvard Law School Library" url="https://nuremberg.law.harvard.edu/imt_intro" tone="dark" />
          </div>
        </aside>
      </div>
    </NurembergSectionShell>
  );
}
