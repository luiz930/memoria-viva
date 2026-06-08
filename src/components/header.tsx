"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Landmark, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/holocausto", label: "O Holocausto" },
  { href: "/vitimas", label: "Vitimas" },
  { href: "/historias", label: "Historias" },
  { href: "/linha-do-tempo", label: "Linha do Tempo" },
  { href: "/auschwitz", label: "Auschwitz" },
  { href: "/fontes-historicas", label: "Fontes" },
  { href: "/nunca-mais", label: "Nunca Mais" },
  { href: "/mensagens", label: "Mensagens" }
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("memoria-viva-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = stored ? stored === "dark" : prefersDark;
    setDarkMode(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  function toggleTheme() {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("memoria-viva-theme", next ? "dark" : "light");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-memorial-ivory/95 backdrop-blur dark:border-white/10 dark:bg-memorial-black/95">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Ir para a pagina inicial">
          <span className="flex h-10 w-10 items-center justify-center border border-memorial-gold text-memorial-gold">
            <Landmark size={21} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-lg text-memorial-black dark:text-memorial-ivory">
              Memória Viva
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegacao principal">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 text-sm transition ${
                pathname === item.href
                  ? "text-memorial-red dark:text-memorial-gold"
                  : "text-memorial-charcoal hover:text-memorial-red dark:text-memorial-mist dark:hover:text-memorial-gold"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="hidden items-center gap-2 border border-memorial-gold px-3 py-2 text-sm text-memorial-black transition hover:bg-memorial-gold/15 dark:text-memorial-ivory sm:flex"
          >
            <BookOpen size={16} aria-hidden="true" />
            Admin
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center border border-black/15 text-memorial-black transition hover:border-memorial-gold dark:border-white/15 dark:text-memorial-ivory"
            aria-label={darkMode ? "Ativar modo claro" : "Ativar modo escuro"}
            title={darkMode ? "Modo claro" : "Modo escuro"}
          >
            {darkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center border border-black/15 text-memorial-black dark:border-white/15 dark:text-memorial-ivory lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-black/10 px-4 py-3 dark:border-white/10 lg:hidden" aria-label="Menu mobile">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-2 py-3 text-sm text-memorial-charcoal hover:bg-black/5 dark:text-memorial-mist dark:hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="px-2 py-3 text-sm text-memorial-charcoal hover:bg-black/5 dark:text-memorial-mist dark:hover:bg-white/5"
            >
              Admin
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
