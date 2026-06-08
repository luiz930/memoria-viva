"use client";

import { Search } from "lucide-react";
import { timelineCategoryLabels } from "@/data/timeline";
import type { TimelineEvent } from "@/types/memorial";

type TimelineFiltersProps = {
  years: number[];
  selectedYear: string;
  selectedCategory: string;
  search: string;
  onYearChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSearchChange: (value: string) => void;
};

export function TimelineFilters({
  years,
  selectedYear,
  selectedCategory,
  search,
  onYearChange,
  onCategoryChange,
  onSearchChange
}: TimelineFiltersProps) {
  return (
    <div className="grid gap-4 border border-white/10 bg-white/[0.04] p-5 lg:grid-cols-[180px_240px_1fr]">
      <label className="grid gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-memorial-gold">
        Ano
        <select
          value={selectedYear}
          onChange={(event) => onYearChange(event.target.value)}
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
        Categoria
        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="border border-white/15 bg-memorial-black px-3 py-3 text-sm normal-case tracking-normal text-memorial-ivory outline-none focus:border-memorial-gold"
        >
          <option value="">Todas</option>
          {Object.entries(timelineCategoryLabels).map(([value, label]) => (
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
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Buscar por titulo, descricao, fonte ou contexto"
            className="w-full border border-white/15 bg-memorial-black py-3 pl-10 pr-4 text-sm normal-case tracking-normal text-memorial-ivory outline-none focus:border-memorial-gold"
          />
        </span>
      </label>
    </div>
  );
}
