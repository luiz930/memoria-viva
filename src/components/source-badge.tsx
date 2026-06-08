import { ExternalLink } from "lucide-react";

type SourceBadgeProps = {
  title?: string;
  sourceName?: string;
  url: string;
  status?: string;
  tone?: "light" | "dark";
};

export function SourceBadge({ title, sourceName, url, status = "Registro verificado", tone = "light" }: SourceBadgeProps) {
  const label = sourceName || title || "Fonte historica";
  const colorClass =
    tone === "dark" ? "text-memorial-ivory" : "text-memorial-charcoal dark:text-memorial-ivory";
  const statusClass = tone === "dark" ? "text-memorial-gold" : "text-memorial-red dark:text-memorial-gold";

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex max-w-full flex-wrap items-center gap-2 border border-memorial-gold/60 px-3 py-2 text-xs font-medium transition hover:bg-memorial-gold/15 ${colorClass}`}
    >
      <span>Fonte: {label}</span>
      <span className={statusClass}>Status: {status}</span>
      <ExternalLink size={14} aria-hidden="true" />
    </a>
  );
}
