import type { Metadata } from "next";
import { AlertTriangle, BookOpenCheck, Handshake, Shield } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { MemorialQuote } from "@/components/memorial-quote";
import { SourceBadge } from "@/components/source-badge";

export const metadata: Metadata = {
  title: "Nunca Mais"
};

const topics = [
  "Propaganda",
  "Desumanizacao",
  "Autoritarismo",
  "Intolerancia",
  "Antissemitismo",
  "Negacionismo",
  "Direitos Humanos"
];

export default function NeverAgainPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <AnimatedSection className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
            Educacao contra o extremismo
          </p>
          <h1 className="mt-3 font-heading text-5xl text-memorial-black dark:text-memorial-ivory">Nunca Mais</h1>
          <p className="mt-6 leading-8 text-memorial-charcoal dark:text-memorial-mist">
            A memoria do Holocausto exige atencao permanente aos mecanismos que transformam odio em politica,
            violencia e genocidio. Estudar o passado e uma responsabilidade publica.
          </p>
        </div>
        <MemorialQuote quote="Lembrar e uma forma de proteger o futuro." />
      </AnimatedSection>

      <AnimatedSection className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[Shield, AlertTriangle, BookOpenCheck, Handshake].map((Icon, index) => (
          <article key={topics[index]} className="border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
            <Icon className="text-memorial-red dark:text-memorial-gold" size={28} aria-hidden="true" />
            <h2 className="mt-4 font-heading text-2xl text-memorial-black dark:text-memorial-ivory">{topics[index]}</h2>
            <p className="mt-3 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
              Reconhecer sinais de risco fortalece educacao, cidadania e protecao dos direitos humanos.
            </p>
          </article>
        ))}
      </AnimatedSection>

      <AnimatedSection className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topics.slice(4).map((topic) => (
          <article key={topic} className="border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
            <h2 className="font-heading text-2xl text-memorial-black dark:text-memorial-ivory">{topic}</h2>
            <p className="mt-3 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
              Tema tratado com linguagem educativa, sem estetica de glorificacao e com fontes verificaveis.
            </p>
          </article>
        ))}
      </AnimatedSection>

      <AnimatedSection className="mt-10">
        <SourceBadge
          title="IHRA - Holocaust denial and distortion"
          url="https://holocaustremembrance.com/resources/working-definition-holocaust-denial-distortion"
        />
      </AnimatedSection>
    </div>
  );
}
