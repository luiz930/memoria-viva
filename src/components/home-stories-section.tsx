"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { listenHistoricalRecords } from "@/lib/firestore";
import type { HistoricalRecord } from "@/types/memorial";
import { StoryCard } from "./story-card";

export function HomeStoriesSection() {
  const [records, setRecords] = useState<HistoricalRecord[]>([]);

  useEffect(() => {
    return listenHistoricalRecords(setRecords, { verifiedOnly: true });
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
          Historias reais
        </p>
        <h2 className="mt-3 font-heading text-4xl text-memorial-black dark:text-memorial-ivory">
          O memorial exibe somente registros verificados no banco.
        </h2>
        <p className="mt-5 leading-8 text-memorial-charcoal dark:text-memorial-mist">
          Cada historia publica precisa estar cadastrada em historicalRecords com isVerified = true e fonte
          historica original. Dados de exemplo nao aparecem no site publico.
        </p>
        <Link
          href="/historias"
          className="mt-6 inline-flex items-center gap-2 bg-memorial-red px-5 py-3 text-sm font-semibold text-white dark:bg-memorial-gold dark:text-memorial-black"
        >
          Conheca as historias <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>

      {records.length ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {records.slice(0, 2).map((record) => (
            <StoryCard key={record.id} story={record} />
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-black/20 bg-white/70 p-8 text-center dark:border-white/20 dark:bg-white/5">
          <p className="font-heading text-2xl text-memorial-black dark:text-memorial-ivory">
            Nenhum registro verificado cadastrado ainda.
          </p>
          <p className="mt-3 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
            Cadastre registros reais no painel administrativo com fonte historica verificavel para que aparecam aqui.
          </p>
        </div>
      )}
    </div>
  );
}
