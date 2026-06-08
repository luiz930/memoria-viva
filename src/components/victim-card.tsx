import type { VictimGroup } from "@/types/memorial";
import { SourceBadge } from "./source-badge";

type VictimCardProps = {
  group: VictimGroup;
};

export function VictimCard({ group }: VictimCardProps) {
  return (
    <article className="border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
        {group.estimate}
      </p>
      <h2 className="mt-3 font-heading text-3xl text-memorial-black dark:text-memorial-ivory">{group.name}</h2>
      <p className="mt-4 leading-7 text-memorial-charcoal dark:text-memorial-mist">{group.description}</p>
      <p className="mt-4 leading-7 text-memorial-charcoal dark:text-memorial-mist">{group.context}</p>
      <div className="mt-5">
        <SourceBadge title={group.sourceTitle} url={group.sourceUrl} />
      </div>
    </article>
  );
}
