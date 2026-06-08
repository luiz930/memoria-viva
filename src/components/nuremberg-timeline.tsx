"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { nurembergIntro, nurembergTimelineEvents } from "@/data/nurembergTrials";
import type { NurembergEventType } from "@/data/nurembergTrials";
import { SourceBadge } from "./source-badge";

const eventTypeLabels: Record<NurembergEventType, string> = {
  julgamento_principal: "Julgamento principal",
  julgamentos_posteriores: "Julgamentos posteriores"
};

export function NurembergTimeline() {
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [search, setSearch] = useState("");

  const years = useMemo(
    () => Array.from(new Set(nurembergTimelineEvents.map((event) => event.year))).sort(),
    []
  );

  const filteredEvents = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return nurembergTimelineEvents.filter((event) => {
      const matchesYear = !selectedYear || String(event.year) === selectedYear;
      const matchesType = !selectedType || event.eventType === selectedType;
      const matchesSearch =
        !normalizedSearch ||
        [event.title, event.description, event.details, event.date, event.sourceName]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesYear && matchesType && matchesSearch;
    });
  }, [search, selectedType, selectedYear]);

  return (
    <section className="mt-20 border-t border-white/10 pt-14">
      <div className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-gold">
          {nurembergIntro.eyebrow}
        </p>
        <h2 className="mt-3 font-heading text-4xl text-memorial-ivory sm:text-5xl">{nurembergIntro.title}</h2>
        <p className="mt-5 leading-8 text-memorial-mist">{nurembergIntro.description}</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {nurembergIntro.summaryCards.map((card) => (
          <article key={card.label} className="border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-memorial-gold">{card.label}</p>
            <strong className="mt-3 block font-heading text-3xl text-memorial-ivory">{card.value}</strong>
            <p className="mt-3 text-sm leading-6 text-memorial-mist">{card.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 grid gap-4 border border-white/10 bg-white/[0.04] p-5 lg:grid-cols-[160px_240px_1fr]">
        <label className="grid gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-memorial-gold">
          Ano
          <select
            value={selectedYear}
            onChange={(event) => setSelectedYear(event.target.value)}
            className="border border-white/15 bg-memorial-black px-3 py-3 text-sm normal-case tracking-normal text-memorial-ivory outline-none focus:border-memorial-gold"
          >
            <option value="">Todos</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-memorial-gold">
          Tipo de evento
          <select
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
            className="border border-white/15 bg-memorial-black px-3 py-3 text-sm normal-case tracking-normal text-memorial-ivory outline-none focus:border-memorial-gold"
          >
            <option value="">Todos</option>
            {Object.entries(eventTypeLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="relative grid gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-memorial-gold">
          Busca
          <span className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-memorial-mist" size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por titulo, descricao, data ou fonte"
              className="w-full border border-white/15 bg-memorial-black py-3 pl-10 pr-4 text-sm normal-case tracking-normal text-memorial-ivory outline-none focus:border-memorial-gold"
            />
          </span>
        </label>
      </div>

      <div className="mt-6 text-sm text-memorial-mist">{filteredEvents.length} evento(s) de Nuremberg encontrado(s)</div>

      <ol className="mt-6 grid gap-5 border-l border-memorial-gold/60 pl-6">
        {filteredEvents.map((event) => (
          <li key={event.id} className="relative">
            <article className="relative border border-white/10 bg-white/[0.04] p-5 transition hover:border-memorial-gold/70">
              <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-memorial-gold ring-4 ring-memorial-black" />
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-memorial-gold">
                  {event.year} - {event.date}
                </p>
                <span className="border border-memorial-gold/50 px-2 py-1 text-xs text-memorial-mist">
                  {eventTypeLabels[event.eventType]}
                </span>
                {event.sensitive ? (
                  <span className="border border-memorial-red px-2 py-1 text-xs text-memorial-mist">
                    Conteudo sensivel
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 font-heading text-2xl text-memorial-ivory">{event.title}</h3>
              <p className="mt-3 max-w-4xl leading-7 text-memorial-mist">{event.description}</p>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-memorial-mist/90">{event.details}</p>
              <div className="mt-5">
                <SourceBadge sourceName={event.sourceName} url={event.sourceUrl} status={event.status} tone="dark" />
              </div>
            </article>
          </li>
        ))}
      </ol>

      {!filteredEvents.length ? (
        <div className="mt-6 border border-dashed border-white/20 p-8 text-center text-sm text-memorial-mist">
          Nenhum evento de Nuremberg encontrado para os filtros selecionados.
        </div>
      ) : null}
    </section>
  );
}
