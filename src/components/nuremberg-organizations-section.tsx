import { Building2, FileText } from "lucide-react";
import { nurembergOrganizations, nurembergSubsequentTrials } from "@/data/nurembergTrials";
import { SourceBadge } from "./source-badge";
import { NurembergSectionShell } from "./nuremberg-section-shell";

export function NurembergOrganizationsSection() {
  return (
    <NurembergSectionShell
      eyebrow="Organizacoes e casos posteriores"
      title="Estruturas julgadas e continuidade da justica"
      description="O tribunal tambem avaliou organizacoes ligadas ao regime. Depois do julgamento principal, outros processos examinaram setores profissionais e administrativos que sustentaram crimes nazistas."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="font-heading text-2xl text-memorial-ivory">Organizacoes indiciadas</h3>
          <div className="mt-4 grid gap-4">
            {nurembergOrganizations.map((organization) => (
              <article key={organization.name} className="border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center border border-memorial-gold/60 text-memorial-gold">
                    <Building2 size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-heading text-xl text-memorial-ivory">{organization.name}</h4>
                    <p className="mt-1 text-sm font-semibold text-memorial-gold">{organization.status}</p>
                    <p className="mt-3 text-sm leading-6 text-memorial-mist">{organization.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-2xl text-memorial-ivory">Julgamentos posteriores</h3>
          <div className="mt-4 grid gap-4">
            {nurembergSubsequentTrials.map((trial) => (
              <article key={trial.title} className="border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center border border-memorial-gold/60 text-memorial-gold">
                    <FileText size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-heading text-xl text-memorial-ivory">{trial.title}</h4>
                    <p className="mt-3 text-sm leading-6 text-memorial-mist">{trial.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <SourceBadge sourceName="Yale Avalon Project - julgamento" url="https://avalon.law.yale.edu/subject_menus/judcont.asp" tone="dark" />
        <SourceBadge sourceName="Harvard Law School Library - 13 trials" url="https://nuremberg.law.harvard.edu/trials" tone="dark" />
      </div>
    </NurembergSectionShell>
  );
}
