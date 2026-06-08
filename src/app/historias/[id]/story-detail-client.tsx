"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SourceBadge } from "@/components/source-badge";
import { getHistoricalRecordById } from "@/lib/firestore";
import type { HistoricalRecord } from "@/types/memorial";

type StoryDetailClientProps = {
  id: string;
};

export function StoryDetailClient({ id }: StoryDetailClientProps) {
  const [story, setStory] = useState<HistoricalRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHistoricalRecordById(id)
      .then(setStory)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-memorial-charcoal dark:text-memorial-mist">Carregando registro...</div>;
  }

  if (!story) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-memorial-charcoal dark:text-memorial-mist">Registro nao encontrado.</div>;
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
      <aside>
        <div className="relative aspect-[4/5] overflow-hidden border border-black/10 bg-memorial-charcoal shadow-sm dark:border-white/10">
          {story.photoUrl ? (
            <Image src={story.photoUrl} alt={`Registro historico de ${story.fullName}`} fill className="object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center px-8 text-center text-memorial-ivory">
              Imagem nao disponivel
            </div>
          )}
        </div>
        <div className="mt-5 border border-black/10 bg-white p-5 text-sm dark:border-white/10 dark:bg-white/5">
          <p className="font-semibold text-memorial-black dark:text-memorial-ivory">Aviso</p>
          <p className="mt-2 leading-6 text-memorial-charcoal dark:text-memorial-mist">
            Este registro e exibido com finalidade memorial e educativa. As informacoes devem ser tratadas com
            respeito e conferidas na fonte historica original.
          </p>
        </div>
      </aside>
      <article>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
          {story.recordType === "victim" ? "Vitima" : "Sobrevivente"} - {story.persecutedGroup}
        </p>
        <h1 className="mt-3 font-heading text-5xl text-memorial-black dark:text-memorial-ivory">{story.fullName}</h1>
        <dl className="mt-8 grid gap-4 border-y border-black/10 py-6 text-sm dark:border-white/10 sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-memorial-black dark:text-memorial-ivory">Nascimento</dt>
            <dd className="mt-1 text-memorial-charcoal dark:text-memorial-mist">
              {[story.birthDate, story.birthPlace].filter(Boolean).join(" - ") || "Nao informado"}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-memorial-black dark:text-memorial-ivory">Falecimento</dt>
            <dd className="mt-1 text-memorial-charcoal dark:text-memorial-mist">
              {[story.deathDate, story.deathPlace].filter(Boolean).join(" - ") || "Nao informado"}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-memorial-black dark:text-memorial-ivory">Grupo perseguido</dt>
            <dd className="mt-1 text-memorial-charcoal dark:text-memorial-mist">{story.persecutedGroup}</dd>
          </div>
          <div>
            <dt className="font-semibold text-memorial-black dark:text-memorial-ivory">Data de inclusao</dt>
            <dd className="mt-1 text-memorial-charcoal dark:text-memorial-mist">{new Date(story.createdAt).toLocaleDateString("pt-BR")}</dd>
          </div>
        </dl>
        <div className="prose-memorial mt-8 text-lg text-memorial-charcoal dark:text-memorial-mist">
          <p>{story.shortBio}</p>
        </div>
        <div className="mt-8">
          <SourceBadge sourceName={story.sourceName} url={story.sourceUrl} />
        </div>
      </article>
    </div>
  );
}
