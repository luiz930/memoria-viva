import Link from "next/link";
import { sources } from "@/data/sources";

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-memorial-black text-memorial-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-heading text-2xl">Memória Viva</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-memorial-mist">
            Memorial digital dedicado as vitimas do nazismo e do Holocausto, com finalidade educativa,
            historica e de preservacao da memoria.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-gold">Navegacao</p>
          <div className="mt-4 grid gap-2 text-sm text-memorial-mist">
            <Link href="/holocausto">O Holocausto</Link>
            <Link href="/vitimas">Vitimas</Link>
            <Link href="/historias">Historias</Link>
            <Link href="/fontes-historicas">Fontes Historicas</Link>
            <Link href="/mensagens">Mensagens</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-gold">Fontes</p>
          <div className="mt-4 grid gap-2 text-sm text-memorial-mist">
            {sources.slice(0, 4).map((source) => (
              <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
                {source.organization}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-memorial-mist">
        Este projeto nao glorifica, promove ou romantiza o nazismo. Todo conteudo tem carater memorial,
        educativo e historico.
      </div>
    </footer>
  );
}
