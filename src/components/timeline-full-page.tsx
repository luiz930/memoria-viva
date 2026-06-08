"use client";

import { useMemo, useState } from "react";
import { timelineEvents } from "@/data/timeline";
import type { TimelineEvent } from "@/types/memorial";
import { NurembergCrimesSection } from "./nuremberg-crimes-section";
import { NurembergDefendantsTable } from "./nuremberg-defendants-table";
import { NurembergJudgesSection } from "./nuremberg-judges-section";
import { NurembergLegacySection } from "./nuremberg-legacy-section";
import { NurembergOrganizationsSection } from "./nuremberg-organizations-section";
import { NurembergTimeline } from "./nuremberg-timeline";
import { TimelineEventCard } from "./timeline-event-card";
import { TimelineEventModal } from "./timeline-event-modal";
import { TimelineFilters } from "./timeline-filters";

export function TimelineFullPage() {
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [search, setSearch] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

  const years = useMemo(() => Array.from(new Set(timelineEvents.map((event) => event.year))).sort(), []);

  const filteredEvents = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return timelineEvents.filter((event) => {
      const matchesYear = !selectedYear || String(event.year) === selectedYear;
      const matchesCategory = !selectedCategory || event.category === selectedCategory;
      const matchesSearch =
        !normalizedSearch ||
        [event.title, event.description, event.details, event.context, event.sourceName, event.date]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesYear && matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory, selectedYear]);

  return (
    <div className="bg-memorial-black text-memorial-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-gold">1933 - 1945</p>
          <h1 className="mt-3 font-heading text-5xl">Linha do Tempo</h1>
          <p className="mt-6 leading-8 text-memorial-mist">
            Esta linha do tempo tem finalidade educativa e memorial. Os eventos sao apresentados com respeito as
            vitimas do nazismo e com base em fontes historicas verificaveis.
          </p>
        </section>

        <section className="mt-10">
          <TimelineFilters
            years={years}
            selectedYear={selectedYear}
            selectedCategory={selectedCategory}
            search={search}
            onYearChange={setSelectedYear}
            onCategoryChange={setSelectedCategory}
            onSearchChange={setSearch}
          />
        </section>

        <section className="mt-10">
          <div className="mb-6 text-sm text-memorial-mist">
            {filteredEvents.length} evento(s) encontrado(s)
          </div>
          <ol className="relative grid gap-6 border-l border-memorial-gold/60 pl-6">
            {filteredEvents.map((event) => (
              <li key={event.id} className="relative">
                <TimelineEventCard event={event} onDetails={setSelectedEvent} />
              </li>
            ))}
          </ol>
          {!filteredEvents.length ? (
            <div className="border border-dashed border-white/20 p-8 text-center text-sm text-memorial-mist">
              Nenhum evento encontrado para os filtros selecionados.
            </div>
          ) : null}
        </section>

        <NurembergTimeline />
        <NurembergCrimesSection />
        <NurembergJudgesSection />
        <NurembergDefendantsTable />
        <NurembergOrganizationsSection />
        <NurembergLegacySection />
      </div>
      <TimelineEventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  );
}
