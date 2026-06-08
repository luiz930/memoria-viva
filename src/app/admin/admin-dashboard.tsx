"use client";

import { FormEvent, useEffect, useState } from "react";
import { signInWithEmailAndPassword, signOut, User } from "firebase/auth";
import { LogIn, LogOut, ShieldCheck } from "lucide-react";
import { AdminForm } from "@/components/admin-form";
import { AdminImportPanel } from "@/components/admin-import-panel";
import { AdminSafeImportAI } from "@/components/admin-safe-import-ai";
import { AdminSidebar } from "@/components/admin-sidebar";
import { sources } from "@/data/sources";
import { timelineEvents } from "@/data/timeline";
import { getHistoricalRecords } from "@/lib/firestore";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";
import type { HistoricalRecord } from "@/types/memorial";

export function AdminDashboard() {
  const [active, setActive] = useState("import");
  const [email, setEmail] = useState("admin@memoriaviva.local");
  const [password, setPassword] = useState("Admin12345!");
  const [user, setUser] = useState<User | null>(null);
  const [records, setRecords] = useState<HistoricalRecord[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const auth = getFirebaseAuth();

  useEffect(() => {
    if (!auth) {
      getHistoricalRecords({ verifiedOnly: false }).then(setRecords).catch(() => setRecords([]));
      return;
    }

    const unsubscribe = auth.onAuthStateChanged((currentUser) => setUser(currentUser));
    return unsubscribe;
  }, [auth]);

  useEffect(() => {
    if (isFirebaseConfigured && !user) {
      setRecords([]);
      return;
    }

    getHistoricalRecords({ verifiedOnly: false }).then(setRecords).catch(() => setRecords([]));
  }, [user]);

  async function handleLogin(event: FormEvent) {
    event.preventDefault();
    setStatus(null);

    if (!auth) {
      setStatus("Firebase nao configurado. Preencha .env.local para autenticar.");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setStatus("Administrador autenticado.");
    } catch {
      setStatus("Falha no login. Verifique o usuario criado no Firebase Authentication.");
    }
  }

  async function handleLogout() {
    if (auth) {
      await signOut(auth);
    }
  }

  const canManage = Boolean(user) || !isFirebaseConfigured;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-memorial-red dark:text-memorial-gold">
            Area protegida
          </p>
          <h1 className="mt-3 font-heading text-5xl text-memorial-black dark:text-memorial-ivory">Painel Administrativo</h1>
          <p className="mt-4 max-w-3xl leading-7 text-memorial-charcoal dark:text-memorial-mist">
            TROQUE ESTA SENHA EM PRODUCAO. O usuario padrao local e admin@memoriaviva.local com senha Admin12345!.
          </p>
        </div>
        {user ? (
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 border border-memorial-red px-4 py-3 text-sm font-semibold text-memorial-red dark:border-memorial-gold dark:text-memorial-gold"
          >
            <LogOut size={17} aria-hidden="true" />
            Sair
          </button>
        ) : null}
      </div>

      {!user && isFirebaseConfigured ? (
        <form onSubmit={handleLogin} className="mb-8 grid max-w-xl gap-4 border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Email
            <input value={email} onChange={(event) => setEmail(event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-memorial-charcoal dark:text-memorial-mist">
            Senha
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="border border-black/15 bg-transparent px-4 py-3 outline-none focus:border-memorial-gold dark:border-white/15" />
          </label>
          <button className="inline-flex w-fit items-center gap-2 bg-memorial-red px-5 py-3 text-sm font-semibold text-white dark:bg-memorial-gold dark:text-memorial-black">
            <LogIn size={17} aria-hidden="true" />
            Entrar
          </button>
        </form>
      ) : null}

      {status ? <p className="mb-6 text-sm text-memorial-charcoal dark:text-memorial-mist">{status}</p> : null}

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <AdminSidebar active={active} onChange={setActive} />
        <section className="min-w-0">
          {active === "import" && canManage ? <AdminImportPanel initialRecords={records} /> : null}
          {active === "safe-ai" && canManage ? <AdminSafeImportAI adminId={user?.email || email} /> : null}
          {active === "stories" && canManage ? (
            <AdminForm
              stories={records.map((record) => ({
                id: record.id,
                type: record.recordType === "victim" ? "Vitima" : "Sobrevivente",
                fullName: record.fullName,
                birthDate: record.birthDate,
                birthPlace: record.birthPlace,
                deathDate: record.deathDate,
                deathPlace: record.deathPlace,
                location: record.deathPlace || record.birthPlace,
                persecutedGroup: record.persecutedGroup,
                shortBio: record.shortBio,
                biography: record.shortBio,
                photoUrl: record.photoUrl,
                sourceUrl: record.sourceUrl,
                sourceTitle: record.sourceName,
                isVerified: record.isVerified,
                createdAt: record.createdAt,
                updatedAt: record.updatedAt
              }))}
            />
          ) : null}
          {active === "timeline" ? (
            <div className="grid gap-3">
              {timelineEvents.map((event) => (
                <article key={event.id} className="border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                  <p className="text-sm font-semibold text-memorial-red dark:text-memorial-gold">{event.year}</p>
                  <h2 className="font-heading text-2xl text-memorial-black dark:text-memorial-ivory">{event.title}</h2>
                </article>
              ))}
            </div>
          ) : null}
          {active === "sources" ? (
            <div className="grid gap-3">
              {sources.map((source) => (
                <article key={source.url} className="border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                  <h2 className="font-heading text-2xl text-memorial-black dark:text-memorial-ivory">{source.organization}</h2>
                  <a className="mt-2 block text-sm text-memorial-red dark:text-memorial-gold" href={source.url} target="_blank" rel="noreferrer">
                    {source.title}
                  </a>
                </article>
              ))}
            </div>
          ) : null}
          {active === "messages" ? (
            <div className="border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
              <h2 className="font-heading text-3xl text-memorial-black dark:text-memorial-ivory">Aprovar mensagens</h2>
              <p className="mt-3 leading-7 text-memorial-charcoal dark:text-memorial-mist">
                No Firestore, novas mensagens entram com approved = false. A aprovacao deve ser feita aqui quando
                o projeto estiver conectado ao Firebase.
              </p>
            </div>
          ) : null}
          {active === "warning" ? (
            <div className="border border-memorial-red bg-white p-6 dark:bg-white/5">
              <ShieldCheck className="text-memorial-red dark:text-memorial-gold" size={30} aria-hidden="true" />
              <h2 className="mt-4 font-heading text-3xl text-memorial-black dark:text-memorial-ivory">Regras de respeito</h2>
              <p className="mt-3 leading-7 text-memorial-charcoal dark:text-memorial-mist">
                Este projeto nao deve glorificar, promover, defender ou romantizar o nazismo. Todo registro precisa
                de fonte verificavel e linguagem memorial.
              </p>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
