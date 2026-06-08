"use client";

import { Search } from "lucide-react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function SearchBar({ value, onChange, placeholder = "Buscar" }: SearchBarProps) {
  return (
    <label className="relative block">
      <span className="sr-only">{placeholder}</span>
      <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-memorial-charcoal dark:text-memorial-mist" size={18} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full border border-black/15 bg-white py-3 pl-11 pr-4 text-sm text-memorial-black outline-none transition focus:border-memorial-gold focus:ring-2 focus:ring-memorial-gold/30 dark:border-white/15 dark:bg-white/5 dark:text-memorial-ivory"
      />
    </label>
  );
}
