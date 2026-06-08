"use client";

import { useEffect, useMemo, useState } from "react";
import { SearchBar } from "@/components/search-bar";
import { StoryCard } from "@/components/story-card";
import { listenHistoricalRecords } from "@/lib/firestore";
import type { HistoricalRecord, HistoricalRecordType, PersecutedGroup } from "@/types/memorial";

const groups: Array<PersecutedGroup | "Todos"> = [
  "Todos",
  "Judeus",
  "Roma e Sinti",
  "Pessoas com deficiencia",
  "Homossexuais",
  "Prisioneiros politicos",
  "Testemunhas de Jeova",
  "Prisioneiros de guerra sovieticos",
  "Outros grupos perseguidos"
];

const types: Array<HistoricalRecordType | "Todos"> = ["Todos", "victim", "survivor"];

export function StoriesPageClient() {
  const [stories, setStories] = useState<HistoricalRecord[]>([]);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<PersecutedGroup | "Todos">("Todos");
  const [type, setType] = useState<HistoricalRecordType | "Todos">("Todos");

  useEffect(() => {
    return listenHistoricalRecords(setStories, { verifiedOnly: true });
  }, []);

  const filteredStories = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return stories.filter((story) => {
      const matchesText =
        !normalized ||
        story.fullName.toLowerCase().includes(normalized) ||
        story.birthPlace.toLowerCase().includes(normalized) ||
        story.deathPlace.toLowerCase().includes(normalized) ||
        story.sourceName.toLowerCase().includes(normalized);
      const matchesGroup = group === "Todos" || story.persecutedGroup === group;
      const matchesType = type === "Todos" || story.recordType === type;
      return matchesText && matchesGroup && matchesType;
    });
  }, [stories, query, group, type]);

  return (
    <div className="grid gap-8">
      <div className="grid gap-4 border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5 lg:grid-cols-[1fr_220px_180px]">
        <SearchBar value={query} onChange={setQuery} placeholder="Buscar por nome, pais ou local" />
        <label className="grid gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-memorial-charcoal dark:text-memorial-mist">
          Grupo
          <select
            value={group}
            onChange={(event) => setGroup(event.target.value as PersecutedGroup | "Todos")}
            className="border border-black/15 bg-transparent px-3 py-3 text-sm normal-case tracking-normal outline-none focus:border-memorial-gold dark:border-white/15"
          >
            {groups.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-memorial-charcoal dark:text-memorial-mist">
          Tipo
          <select
            value={type}
            onChange={(event) => setType(event.target.value as HistoricalRecordType | "Todos")}
            className="border border-black/15 bg-transparent px-3 py-3 text-sm normal-case tracking-normal outline-none focus:border-memorial-gold dark:border-white/15"
          >
            {types.map((item) => (
              <option key={item} value={item}>
                {item === "victim" ? "Vitima" : item === "survivor" ? "Sobrevivente" : "Todos"}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredStories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>

      {!filteredStories.length ? (
        <div className="border border-dashed border-black/20 p-10 text-center text-memorial-charcoal dark:border-white/20 dark:text-memorial-mist">
          Nenhuma historia encontrada para os filtros selecionados.
        </div>
      ) : null}
    </div>
  );
}
