import type { Metadata } from "next";
import { MessageWall } from "@/components/message-wall";

export const metadata: Metadata = {
  title: "Mensagens"
};

export default function MessagesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
          Mural memorial
        </p>
        <h1 className="mt-3 font-heading text-5xl text-memorial-black dark:text-memorial-ivory">Mensagens</h1>
        <p className="mt-6 leading-8 text-memorial-charcoal dark:text-memorial-mist">
          Visitantes podem deixar homenagens. Por respeito e seguranca, cada mensagem entra como approved = false
          e depende de aprovacao do administrador.
        </p>
      </div>
      <MessageWall />
    </div>
  );
}
