import type { TimelineEvent } from "@/types/memorial";
import { TimelineEventCard } from "./timeline-event-card";

type TimelineProps = {
  events: TimelineEvent[];
};

export function Timeline({ events }: TimelineProps) {
  return (
    <ol className="relative grid gap-6 border-l border-memorial-gold/60 pl-6">
      {events.map((event) => (
        <li key={event.id} className="relative">
          <TimelineEventCard event={event} />
        </li>
      ))}
    </ol>
  );
}
