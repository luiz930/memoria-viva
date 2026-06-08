"use client";

import { RotateCcw } from "lucide-react";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-heading text-4xl text-memorial-black dark:text-memorial-ivory">Erro ao carregar</h1>
      <p className="mt-4 text-memorial-charcoal dark:text-memorial-mist">
        Algo impediu a exibicao desta pagina. Tente novamente.
      </p>
      <button
        onClick={reset}
        className="mt-6 inline-flex items-center gap-2 bg-memorial-red px-5 py-3 text-sm font-semibold text-white dark:bg-memorial-gold dark:text-memorial-black"
      >
        <RotateCcw size={17} aria-hidden="true" />
        Recarregar
      </button>
    </div>
  );
}
