import type { Metadata } from "next";
import { StoriesPageClient } from "./stories-page-client";

export const metadata: Metadata = {
  title: "Historias"
};

export default function StoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
          Registros verificados
        </p>
        <h1 className="mt-3 font-heading text-5xl text-memorial-black dark:text-memorial-ivory">Historias Reais</h1>
        <p className="mt-6 leading-8 text-memorial-charcoal dark:text-memorial-mist">
          Listagem dinamica de registros verificados em historicalRecords, com fonte historica obrigatoria e
          link para consulta original.
        </p>
      </div>
      <StoriesPageClient />
    </div>
  );
}
