import type { ReactNode } from "react";

type NurembergSectionShellProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function NurembergSectionShell({ eyebrow, title, description, children }: NurembergSectionShellProps) {
  return (
    <section className="mt-16 border-t border-white/10 pt-12">
      <div className="max-w-4xl">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-gold">{eyebrow}</p>
        ) : null}
        <h2 className="mt-3 font-heading text-3xl text-memorial-ivory sm:text-4xl">{title}</h2>
        {description ? <p className="mt-4 leading-8 text-memorial-mist">{description}</p> : null}
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}
