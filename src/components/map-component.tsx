import { MapPinned } from "lucide-react";

export function MapComponent() {
  const points = [
    { label: "Auschwitz I", left: "42%", top: "48%" },
    { label: "Birkenau", left: "57%", top: "57%" },
    { label: "Monowitz", left: "68%", top: "39%" }
  ];

  return (
    <div className="relative min-h-[360px] overflow-hidden border border-black/10 bg-memorial-charcoal text-memorial-ivory shadow-sm dark:border-white/10">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(245,241,232,0.08)_1px,transparent_1px),linear-gradient(0deg,rgba(245,241,232,0.08)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute inset-8 border border-memorial-gold/45" />
      <div className="relative z-10 p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-gold">Mapa interativo</p>
        <h2 className="mt-2 font-heading text-3xl">Complexo Auschwitz</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-memorial-mist">
          Representacao educativa simplificada. Use fontes historicas e mapas oficiais para estudo aprofundado.
        </p>
      </div>
      {points.map((point) => (
        <button
          key={point.label}
          type="button"
          className="group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2"
          style={{ left: point.left, top: point.top }}
          aria-label={point.label}
          title={point.label}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-memorial-gold text-memorial-black shadow-lg">
            <MapPinned size={18} aria-hidden="true" />
          </span>
          <span className="max-w-32 bg-memorial-black/90 px-3 py-2 text-xs opacity-0 transition group-hover:opacity-100 group-focus:opacity-100">
            {point.label}
          </span>
        </button>
      ))}
    </div>
  );
}
