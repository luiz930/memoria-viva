"use client";

import { FormEvent, useEffect, useState } from "react";
import { Send } from "lucide-react";
import type { VisitorMessage } from "@/types/memorial";
import { getApprovedMessages, submitVisitorMessage } from "@/lib/firestore";

export function MessageWall() {
  const [messages, setMessages] = useState<VisitorMessage[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getApprovedMessages().then(setMessages).catch(() => setMessages([]));
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await submitVisitorMessage({ name, message });
      setName("");
      setMessage("");
      setStatus("Mensagem enviada para aprovacao do administrador.");
    } catch {
      setStatus("Nao foi possivel enviar a mensagem agora.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
      <form onSubmit={handleSubmit} className="grid h-fit gap-4 border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div>
          <h2 className="font-heading text-3xl text-memorial-black dark:text-memorial-ivory">Deixe uma mensagem</h2>
          <p className="mt-2 text-sm leading-6 text-memorial-charcoal dark:text-memorial-mist">
            As mensagens passam por aprovacao antes de aparecer no mural.
          </p>
        </div>
        <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
          Nome
          <input
            required
            minLength={2}
            maxLength={80}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="border border-black/15 bg-transparent px-4 py-3 text-memorial-black outline-none focus:border-memorial-gold dark:border-white/15 dark:text-memorial-ivory"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
          Mensagem
          <textarea
            required
            minLength={10}
            maxLength={800}
            rows={6}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="resize-none border border-black/15 bg-transparent px-4 py-3 text-memorial-black outline-none focus:border-memorial-gold dark:border-white/15 dark:text-memorial-ivory"
          />
        </label>
        <button
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 bg-memorial-red px-5 py-3 text-sm font-semibold text-white transition hover:bg-memorial-black disabled:cursor-not-allowed disabled:opacity-60 dark:bg-memorial-gold dark:text-memorial-black"
        >
          <Send size={17} aria-hidden="true" />
          {loading ? "Enviando..." : "Enviar para aprovacao"}
        </button>
        {status ? <p className="text-sm text-memorial-charcoal dark:text-memorial-mist">{status}</p> : null}
      </form>

      <div className="grid gap-4">
        {messages.map((item) => (
          <article key={item.id ?? item.createdAt} className="border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
            <p className="font-heading text-2xl text-memorial-black dark:text-memorial-ivory">{item.name}</p>
            <p className="mt-3 leading-7 text-memorial-charcoal dark:text-memorial-mist">{item.message}</p>
          </article>
        ))}
        {!messages.length ? (
          <div className="border border-dashed border-black/20 p-8 text-center text-sm text-memorial-charcoal dark:border-white/20 dark:text-memorial-mist">
            Nenhuma mensagem aprovada ainda.
          </div>
        ) : null}
      </div>
    </div>
  );
}
