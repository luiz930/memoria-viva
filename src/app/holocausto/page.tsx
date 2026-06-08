import type { Metadata } from "next";
import { AnimatedSection } from "@/components/animated-section";
import { SourceBadge } from "@/components/source-badge";

export const metadata: Metadata = {
  title: "O Holocausto"
};

const topics = [
  "Ascensao do nazismo",
  "Antissemitismo",
  "Leis de Nuremberg",
  "Guetos",
  "Campos de concentracao",
  "Campos de exterminio",
  "Deportacoes",
  "Libertacao dos campos",
  "Queda da Alemanha Nazista"
];

export default function HolocaustPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <AnimatedSection className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
          Educacao historica
        </p>
        <h1 className="mt-3 font-heading text-5xl text-memorial-black dark:text-memorial-ivory">O Holocausto</h1>
        <div className="prose-memorial mt-6 text-memorial-charcoal dark:text-memorial-mist">
          <p>
            O Holocausto foi o genocidio sistematico de aproximadamente seis milhoes de judeus pelo regime
            nazista e seus colaboradores. A perseguicao comecou antes da guerra por meio de propaganda,
            exclusao legal, violencia politica e antissemitismo estatal.
          </p>
          <p>
            Outros grupos tambem foram perseguidos: Roma e Sinti, pessoas com deficiencia, homossexuais,
            Testemunhas de Jeova, prisioneiros politicos, povos eslavos e prisioneiros sovieticos.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-12 grid gap-4 md:grid-cols-3">
        {topics.map((topic) => (
          <article key={topic} className="border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
            <h2 className="font-heading text-2xl text-memorial-black dark:text-memorial-ivory">{topic}</h2>
            <p className="mt-3 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
              Topico documentado com abordagem educativa, linguagem respeitosa e fontes historicas verificaveis.
            </p>
          </article>
        ))}
      </AnimatedSection>

      <AnimatedSection className="mt-12 border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
        <h2 className="font-heading text-3xl text-memorial-black dark:text-memorial-ivory">Fontes para estudo</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <SourceBadge title="USHMM - Introduction to the Holocaust" url="https://encyclopedia.ushmm.org/content/en/article/introduction-to-the-holocaust" />
          <SourceBadge title="Yad Vashem - About the Holocaust" url="https://www.yadvashem.org/holocaust/about.html" />
          <SourceBadge title="USHMM - Nazi Camps" url="https://encyclopedia.ushmm.org/content/en/article/nazi-camps" />
        </div>
      </AnimatedSection>
    </div>
  );
}
