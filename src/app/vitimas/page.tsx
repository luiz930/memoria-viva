import type { Metadata } from "next";
import { AnimatedSection } from "@/components/animated-section";
import { VictimCard } from "@/components/victim-card";
import { victimGroups } from "@/data/victim-groups";

export const metadata: Metadata = {
  title: "Vitimas"
};

export default function VictimsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <AnimatedSection className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
          Grupos perseguidos
        </p>
        <h1 className="mt-3 font-heading text-5xl text-memorial-black dark:text-memorial-ivory">As Vitimas</h1>
        <p className="mt-6 leading-8 text-memorial-charcoal dark:text-memorial-mist">
          Cada categoria abaixo apresenta descricao, contexto historico, numero estimado de vitimas e fonte
          historica. Estimativas podem variar conforme metodologia e documentacao disponivel.
        </p>
      </AnimatedSection>
      <AnimatedSection className="mt-10 grid gap-5 md:grid-cols-2">
        {victimGroups.map((group) => (
          <VictimCard key={group.name} group={group} />
        ))}
      </AnimatedSection>
    </div>
  );
}
