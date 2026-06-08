import Link from "next/link";
import { Clock } from "lucide-react";
import { timelinePreviewEvents } from "@/data/timeline";
import { TimelineEventCard } from "./timeline-event-card";

export function TimelinePreview() {
  return (
    <section className="bg-memorial-black px-4 py-12 text-memorial-ivory sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-gold">Linha do tempo</p>
            <h2 className="mt-3 font-heading text-4xl">De 1933 a 1945</h2>
          </div>
          <Link href="/linha-do-tempo" className="inline-flex items-center gap-2 text-sm font-semibold text-memorial-gold">
            Ver timeline completa <Clock size={17} aria-hidden="true" />
          </Link>
        </div>
        <ol className="relative grid gap-6 border-l border-memorial-gold/60 pl-6">
          {timelinePreviewEvents.map((event) => (
            <li key={event.id} className="relative">
              <TimelineEventCard event={event} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
