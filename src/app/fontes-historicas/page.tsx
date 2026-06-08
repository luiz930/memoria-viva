import type { Metadata } from "next";
import { AlertTriangle, Database, ShieldCheck } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { ExternalResearchLinks } from "@/components/external-research-links";

export const metadata: Metadata = {
  title: "Fontes Historicas"
};

export default function HistoricalSourcesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <AnimatedSection className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
          Integracao responsavel
        </p>
        <h1 className="mt-3 font-heading text-5xl text-memorial-black dark:text-memorial-ivory">
          Fontes Historicas
        </h1>
        <p className="mt-6 leading-8 text-memorial-charcoal dark:text-memorial-mist">
          O Memória Viva utiliza apenas registros com fonte historica verificavel. Esta pagina
          direciona pesquisadores e administradores para bases oficiais, respeitando termos de uso, direitos
          autorais e limites de redistribuicao de dados.
        </p>
      </AnimatedSection>

      <AnimatedSection className="mt-10 grid gap-5 md:grid-cols-3">
        <article className="border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
          <Database className="text-memorial-red dark:text-memorial-gold" size={28} aria-hidden="true" />
          <h2 className="mt-4 font-heading text-2xl text-memorial-black dark:text-memorial-ivory">
            Bases oficiais
          </h2>
          <p className="mt-3 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
            Os links abaixo levam a instituicoes reconhecidas para consulta direta e verificacao de registros.
          </p>
        </article>
        <article className="border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
          <ShieldCheck className="text-memorial-red dark:text-memorial-gold" size={28} aria-hidden="true" />
          <h2 className="mt-4 font-heading text-2xl text-memorial-black dark:text-memorial-ivory">
            Registros verificados
          </h2>
          <p className="mt-3 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
            O site publico exibe apenas registros marcados como verificados e sempre com link para a fonte original.
          </p>
        </article>
        <article className="border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
          <AlertTriangle className="text-memorial-red dark:text-memorial-gold" size={28} aria-hidden="true" />
          <h2 className="mt-4 font-heading text-2xl text-memorial-black dark:text-memorial-ivory">
            Sem scraping
          </h2>
          <p className="mt-3 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
            Nenhuma importacao automatica de bases externas foi implementada. Futuras APIs dependem de autorizacao
            e termos oficiais.
          </p>
        </article>
      </AnimatedSection>

      <AnimatedSection className="mt-12">
        <ExternalResearchLinks />
      </AnimatedSection>
    </div>
  );
}
