"use client";

import { Save, Trash2 } from "lucide-react";
import type { MemorialStory } from "@/types/memorial";

type AdminFormProps = {
  stories: MemorialStory[];
};

export function AdminForm({ stories }: AdminFormProps) {
  return (
    <div className="grid gap-6">
      <form className="grid gap-4 border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
        <div>
          <h2 className="font-heading text-3xl text-memorial-black dark:text-memorial-ivory">Cadastrar historia</h2>
          <p className="mt-2 text-sm text-memorial-charcoal dark:text-memorial-mist">
            Use fontes verificaveis antes de publicar qualquer registro.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {["Nome completo", "Local de nascimento", "Grupo perseguido", "URL da fonte"].map((label) => (
            <label key={label} className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
              {label}
              <input className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
            </label>
          ))}
        </div>
        <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
          Biografia
          <textarea rows={7} className="resize-none border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
        </label>
        <button type="button" className="inline-flex w-fit items-center gap-2 bg-memorial-red px-5 py-3 text-sm font-semibold text-white dark:bg-memorial-gold dark:text-memorial-black">
          <Save size={17} aria-hidden="true" />
          Salvar registro
        </button>
      </form>

      <div className="grid gap-3">
        {stories.map((story) => (
          <article key={story.id} className="flex flex-col justify-between gap-4 border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-white/5 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold text-memorial-black dark:text-memorial-ivory">{story.fullName}</p>
              <p className="text-sm text-memorial-charcoal dark:text-memorial-mist">
                {story.type} - {story.persecutedGroup}
              </p>
            </div>
            <button type="button" className="inline-flex w-fit items-center gap-2 border border-memorial-red px-3 py-2 text-sm text-memorial-red dark:border-memorial-gold dark:text-memorial-gold">
              <Trash2 size={16} aria-hidden="true" />
              Excluir
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
