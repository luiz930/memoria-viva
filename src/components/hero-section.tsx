import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Library, UserRoundSearch } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-memorial-black text-memorial-ivory">
      <div className="absolute inset-0 opacity-35">
        <Image
          src="https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1800&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-memorial-black via-memorial-black/88 to-memorial-black/58" />

      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl content-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-memorial-gold">
            Memorial historico digital
          </p>
          <h1 className="font-heading text-5xl leading-tight sm:text-6xl lg:text-7xl">Memória Viva</h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-memorial-mist">
            Cada nome representa uma vida. Cada historia representa uma familia. Cada memoria e um
            compromisso com o futuro.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/historias"
              className="inline-flex items-center gap-2 bg-memorial-gold px-5 py-3 text-sm font-semibold text-memorial-black transition hover:bg-memorial-ivory"
            >
              <UserRoundSearch size={18} aria-hidden="true" />
              Conheca as historias
            </Link>
            <Link
              href="/holocausto"
              className="inline-flex items-center gap-2 border border-memorial-gold px-5 py-3 text-sm font-semibold text-memorial-ivory transition hover:bg-memorial-gold/15"
            >
              <Library size={18} aria-hidden="true" />
              Entenda o Holocausto
            </Link>
            <Link
              href="/linha-do-tempo"
              className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-sm font-semibold text-memorial-ivory transition hover:border-memorial-gold"
            >
              <CalendarDays size={18} aria-hidden="true" />
              Linha do Tempo
            </Link>
          </div>

          <div className="mt-10 grid gap-3 border-l-4 border-memorial-gold/80 pl-5 text-sm leading-6 text-memorial-mist sm:grid-cols-3">
            <p>
              <span className="block font-semibold text-memorial-gold">Registros verificados</span>
              Historias reais cadastradas no banco.
            </p>
            <p>
              <span className="block font-semibold text-memorial-gold">Linha do tempo</span>
              Eventos de 1933 a 1945 com fontes.
            </p>
            <p>
              <span className="block font-semibold text-memorial-gold">Compromisso</span>
              Conteudo educativo e respeito as vitimas.
            </p>
          </div>
        </div>

        <a href="#conteudo" className="mt-12 inline-flex w-fit items-center gap-2 text-sm text-memorial-mist">
          Continuar leitura <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
