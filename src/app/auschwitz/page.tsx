import type { Metadata } from "next";
import Image from "next/image";
import { AnimatedSection } from "@/components/animated-section";
import { MapComponent } from "@/components/map-component";
import { SourceBadge } from "@/components/source-badge";

export const metadata: Metadata = {
  title: "Auschwitz"
};

export default function AuschwitzPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <AnimatedSection className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
            Memorial e museu
          </p>
          <h1 className="mt-3 font-heading text-5xl text-memorial-black dark:text-memorial-ivory">Auschwitz</h1>
          <div className="prose-memorial mt-6 text-memorial-charcoal dark:text-memorial-mist">
            <p>
              Auschwitz foi um complexo de campos de concentracao e exterminio operado pela Alemanha nazista
              na Polonia ocupada. O local se tornou simbolo central do genocidio dos judeus europeus e de
              outros crimes nazistas.
            </p>
            <p>
              O complexo incluiu Auschwitz I, Auschwitz II-Birkenau e Auschwitz III-Monowitz, alem de subcampos.
              Deportacoes chegaram de varias regioes da Europa. Em janeiro de 1945, o campo foi libertado.
            </p>
          </div>
          <div className="mt-6">
            <SourceBadge title="Auschwitz-Birkenau Memorial - History" url="https://www.auschwitz.org/en/history/" />
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden border border-black/10 bg-memorial-charcoal shadow-sm dark:border-white/10">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Auschwitz_Birkenau_entrance.jpg/1024px-Auschwitz_Birkenau_entrance.jpg"
            alt="Entrada historica de Auschwitz-Birkenau"
            fill
            className="object-cover"
          />
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-12">
        <MapComponent />
      </AnimatedSection>

      <AnimatedSection className="mt-12 grid gap-5 md:grid-cols-3">
        {["O que foi", "Estrutura do complexo", "Deportacoes e libertacao"].map((title) => (
          <article key={title} className="border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
            <h2 className="font-heading text-2xl text-memorial-black dark:text-memorial-ivory">{title}</h2>
            <p className="mt-3 leading-7 text-memorial-charcoal dark:text-memorial-mist">
              Conteudo educativo com foco em memoria, documentacao historica e respeito as vitimas.
            </p>
          </article>
        ))}
      </AnimatedSection>
    </div>
  );
}
