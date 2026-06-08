"use client";

import { X } from "lucide-react";
import type { TimelineEvent } from "@/types/memorial";
import { timelineCategoryLabels } from "@/data/timeline";
import { SourceBadge } from "./source-badge";

type TimelineEventModalProps = {
  event: TimelineEvent | null;
  onClose: () => void;
};

export function TimelineEventModal({ event, onClose }: TimelineEventModalProps) {
  if (!event) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 px-4 py-8" role="dialog" aria-modal="true">
      <article className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-memorial-gold/50 bg-memorial-black p-6 text-memorial-ivory shadow-memorial">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-memorial-gold">
              {event.year} - {event.date}
            </p>
            <h2 className="mt-3 font-heading text-4xl">{event.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 text-memorial-ivory hover:border-memorial-gold"
            aria-label="Fechar detalhes"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 text-xs">
          <span className="border border-memorial-gold/50 px-2 py-1 text-memorial-mist">
            {timelineCategoryLabels[event.category]}
          </span>
          <span className="border border-memorial-gold/50 px-2 py-1 text-memorial-mist">{event.status}</span>
          {event.sensitive ? <span className="border border-memorial-red px-2 py-1 text-memorial-mist">Conteudo sensivel</span> : null}
        </div>

        {event.sensitive ? (
          <div className="mt-5 border border-memorial-red/70 bg-memorial-red/10 p-4 text-sm leading-6 text-memorial-mist">
            Este evento envolve violencia, perseguicao ou morte. O conteudo e apresentado com finalidade educativa e memorial.
          </div>
        ) : null}

        <section className="mt-6">
          <h3 className="font-heading text-2xl">Descricao completa</h3>
          <p className="mt-3 leading-7 text-memorial-mist">{event.details}</p>
        </section>

        <section className="mt-6">
          <h3 className="font-heading text-2xl">Contexto historico</h3>
          <p className="mt-3 leading-7 text-memorial-mist">{event.context}</p>
        </section>

        <section className="mt-6">
          <h3 className="font-heading text-2xl">Fonte principal</h3>
          <div className="mt-3">
            <SourceBadge sourceName={event.sourceName} url={event.sourceUrl} status={event.status} tone="dark" />
          </div>
        </section>

        {event.relatedSources?.length ? (
          <section className="mt-6">
            <h3 className="font-heading text-2xl">Fontes relacionadas</h3>
            <div className="mt-3 flex flex-wrap gap-3">
              {event.relatedSources.map((source) => (
                <SourceBadge key={source.url} sourceName={source.name} url={source.url} status="Fonte relacionada" tone="dark" />
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </div>
  );
}
