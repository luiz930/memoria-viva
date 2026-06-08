"use client";

import { BookOpen, CalendarDays, Database, FileUp, MessageSquare, ScrollText, ShieldAlert } from "lucide-react";

const items = [
  { id: "import", label: "Importacao", icon: FileUp },
  { id: "safe-ai", label: "Importacao IA", icon: ShieldAlert },
  { id: "stories", label: "Historias", icon: BookOpen },
  { id: "timeline", label: "Linha do tempo", icon: CalendarDays },
  { id: "sources", label: "Fontes", icon: Database },
  { id: "messages", label: "Mensagens", icon: MessageSquare },
  { id: "warning", label: "Aviso", icon: ScrollText }
];

type AdminSidebarProps = {
  active: string;
  onChange: (active: string) => void;
};

export function AdminSidebar({ active, onChange }: AdminSidebarProps) {
  return (
    <aside className="border border-black/10 bg-white p-3 dark:border-white/10 dark:bg-white/5">
      <nav className="grid gap-2" aria-label="Navegacao administrativa">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`flex items-center gap-3 px-3 py-3 text-left text-sm transition ${
                active === item.id
                  ? "bg-memorial-red text-white dark:bg-memorial-gold dark:text-memorial-black"
                  : "text-memorial-charcoal hover:bg-black/5 dark:text-memorial-mist dark:hover:bg-white/5"
              }`}
            >
              <Icon size={17} aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
