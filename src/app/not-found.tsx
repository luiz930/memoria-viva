import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
        404
      </p>
      <h1 className="mt-3 font-heading text-5xl text-memorial-black dark:text-memorial-ivory">Pagina nao encontrada</h1>
      <p className="mt-5 text-memorial-charcoal dark:text-memorial-mist">
        O registro ou pagina solicitada nao existe neste memorial.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 bg-memorial-red px-5 py-3 text-sm font-semibold text-white dark:bg-memorial-gold dark:text-memorial-black"
      >
        <Home size={17} aria-hidden="true" />
        Voltar ao inicio
      </Link>
    </div>
  );
}
