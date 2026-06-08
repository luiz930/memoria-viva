import { ExternalLink, Search } from "lucide-react";
import { externalResearchLinks } from "@/data/external-research-links";

export function ExternalResearchLinks() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {externalResearchLinks.map((source) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-44 flex-col justify-between border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-memorial-gold dark:border-white/10 dark:bg-white/5"
        >
          <span>
            <Search className="text-memorial-red dark:text-memorial-gold" size={24} aria-hidden="true" />
            <span className="mt-4 block font-heading text-2xl text-memorial-black dark:text-memorial-ivory">
              {source.name}
            </span>
            <span className="mt-3 block text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
              {source.description}
            </span>
          </span>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-memorial-red dark:text-memorial-gold">
            {source.label}
            <ExternalLink size={16} aria-hidden="true" />
          </span>
        </a>
      ))}
    </div>
  );
}
