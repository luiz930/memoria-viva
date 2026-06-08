import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { HistoricalRecord } from "@/types/memorial";
import { SourceBadge } from "./source-badge";

type StoryCardProps = {
  story: HistoricalRecord;
};

export function StoryCard({ story }: StoryCardProps) {
  return (
    <article className="grid overflow-hidden border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-memorial dark:border-white/10 dark:bg-white/5">
      <div className="relative aspect-[4/3] bg-memorial-charcoal">
        {story.photoUrl ? (
          <Image src={story.photoUrl} alt={`Retrato ou registro historico de ${story.fullName}`} fill className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center px-6 text-center text-sm text-memorial-ivory">
            Imagem nao disponivel
          </div>
        )}
      </div>
      <div className="grid gap-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
            {story.recordType === "victim" ? "Vitima" : "Sobrevivente"} - {story.persecutedGroup}
          </p>
          <h2 className="mt-2 font-heading text-2xl text-memorial-black dark:text-memorial-ivory">{story.fullName}</h2>
          <p className="mt-1 text-sm text-memorial-charcoal dark:text-memorial-mist">
            {[story.birthDate, story.birthPlace].filter(Boolean).join(" - ") || "Dados biograficos em verificacao"}
          </p>
        </div>
        <p className="line-clamp-4 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">{story.shortBio}</p>
        <SourceBadge sourceName={story.sourceName} url={story.sourceUrl} />
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/historias/${story.id}`}
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-memorial-red transition hover:text-memorial-black dark:text-memorial-gold dark:hover:text-memorial-ivory"
          >
            Ler Historia <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a
            href={story.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-memorial-charcoal transition hover:text-memorial-red dark:text-memorial-mist dark:hover:text-memorial-gold"
          >
            Ver fonte original <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
