import { BookMarked, Heart, ShieldAlert, UsersRound } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { HeroSection } from "@/components/hero-section";
import { HomeStoriesSection } from "@/components/home-stories-section";
import { MemorialQuote } from "@/components/memorial-quote";
import { TimelinePreview } from "@/components/timeline-preview";
import { SourceBadge } from "@/components/source-badge";

const sections = [
  {
    title: "O que foi o Holocausto?",
    icon: BookMarked,
    text: "O Holocausto foi o genocidio sistematico de aproximadamente seis milhoes de judeus pelo regime nazista e seus colaboradores, dentro de uma politica mais ampla de perseguicao e assassinato."
  },
  {
    title: "As Vitimas",
    icon: UsersRound,
    text: "Judeus, Roma e Sinti, pessoas com deficiencia, homossexuais, opositores politicos, Testemunhas de Jeova, prisioneiros sovieticos e outros grupos foram perseguidos."
  },
  {
    title: "Nunca Mais",
    icon: ShieldAlert,
    text: "A memoria historica ajuda a reconhecer propaganda, desumanizacao, autoritarismo, negacionismo e intolerancia antes que se tornem violencia."
  }
];

export default function Home() {
  return (
    <>
      <HeroSection />
      <div id="conteudo" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <AnimatedSection className="grid gap-6 md:grid-cols-3">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <article key={section.title} className="border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
                <Icon className="text-memorial-red dark:text-memorial-gold" size={28} aria-hidden="true" />
                <h2 className="mt-5 font-heading text-3xl text-memorial-black dark:text-memorial-ivory">{section.title}</h2>
                <p className="mt-4 leading-7 text-memorial-charcoal dark:text-memorial-mist">{section.text}</p>
              </article>
            );
          })}
        </AnimatedSection>

        <AnimatedSection className="mt-16">
          <HomeStoriesSection />
        </AnimatedSection>

        <AnimatedSection className="-mx-4 mt-16 sm:-mx-6 lg:-mx-8">
          <TimelinePreview />
        </AnimatedSection>

        <AnimatedSection className="mt-16 grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <MemorialQuote quote="Lembrar e uma forma de proteger o futuro." caption="Memoria, educacao e direitos humanos." />
          <div className="border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
            <Heart className="text-memorial-red dark:text-memorial-gold" size={30} aria-hidden="true" />
            <h2 className="mt-4 font-heading text-3xl text-memorial-black dark:text-memorial-ivory">Compromisso historico</h2>
            <p className="mt-4 leading-7 text-memorial-charcoal dark:text-memorial-mist">
              Este site nao promove, glorifica ou romantiza o nazismo. Todo conteudo tem carater memorial,
              educativo e historico.
            </p>
            <div className="mt-5">
              <SourceBadge
                title="USHMM - Introduction to the Holocaust"
                url="https://encyclopedia.ushmm.org/content/en/article/introduction-to-the-holocaust"
              />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </>
  );
}
