"use client";

import { ExternalLink, Info } from "lucide-react";
import type { TimelineEvent } from "@/types/memorial";
import { timelineCategoryLabels } from "@/data/timeline";
import { SourceBadge } from "./source-badge";

type TimelineEventCardProps = {
  event: TimelineEvent;
  onDetails?: (event: TimelineEvent) => void;
};

export function TimelineEventCard({ event, onDetails }: TimelineEventCardProps) {
  return (
    <article className="relative border border-white/10 bg-white/[0.04] p-5 shadow-sm transition hover:border-memorial-gold/70">
      <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-memorial-gold ring-4 ring-memorial-black" />
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-memorial-gold">
          {event.year} - {event.date}
        </p>
        <span className="border border-memorial-gold/50 px-2 py-1 text-xs text-memorial-mist">
          {timelineCategoryLabels[event.category]}
        </span>
        {event.sensitive ? (
          <span className="border border-memorial-red px-2 py-1 text-xs text-memorial-mist">
            Conteudo sensivel
          </span>
        ) : null}
      </div>
      <h2 className="mt-3 font-heading text-2xl text-memorial-ivory">{event.title}</h2>
      <p className="mt-3 max-w-3xl leading-7 text-memorial-mist">{event.description}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <SourceBadge sourceName={event.sourceName} url={event.sourceUrl} status={event.status} tone="dark" />
        {onDetails ? (
          <button
            type="button"
            onClick={() => onDetails(event)}
            className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 text-xs font-semibold text-memorial-ivory transition hover:border-memorial-gold"
          >
            <Info size={14} aria-hidden="true" />
            Ver detalhes
          </button>
        ) : null}
        <a
          href={event.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 text-xs font-semibold text-memorial-ivory transition hover:border-memorial-gold"
        >
          Fonte externa <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
