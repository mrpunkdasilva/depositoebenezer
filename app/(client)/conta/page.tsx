import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth";

export const metadata: Metadata = { title: "Minha conta" };

export default async function ContaPage() {
  const user = await requireRole(["client"], "/conta");
  const firstName = user.name.trim().split(/\s+/)[0] || "você";

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-800 to-brand-950 p-6 text-white shadow-lg shadow-brand-950/10 sm:p-8">
        <p className="text-[11px] font-black uppercase tracking-[0.16em] text-brand-200">Bem-vindo(a)</p>
        <h1 className="mt-2 text-balance text-2xl font-black tracking-tight sm:text-3xl">
          Tudo pronto para seu próximo orçamento, {firstName}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-100/90 sm:text-base">
          Monte sua lista de materiais, salve seus orçamentos e acompanhe tudo em um só lugar. Quando quiser, envie direto pelo WhatsApp.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/catalogo"
            className="inline-flex h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 shadow-sm transition hover:bg-brand-50"
          >
            Montar orçamento
          </Link>
          <Link
            href="/conta/orcamentos"
            className="inline-flex h-11 items-center rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/15"
          >
            Ver meus orçamentos
          </Link>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/conta/orcamentos"
          className="group rounded-2xl border border-sand-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
              <path d="M9 12h6" /><path d="M9 16h6" /><path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><path d="M14 3v5h5" />
            </svg>
          </div>
          <p className="font-bold text-brand-950">Meus orçamentos</p>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">Consulte os orçamentos que você salvou ao enviar pelo WhatsApp.</p>
          <span className="mt-3 inline-flex text-xs font-bold text-brand-700 group-hover:underline">Acessar →</span>
        </Link>

        <Link
          href="/conta/perfil"
          className="group rounded-2xl border border-sand-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
              <circle cx="12" cy="8" r="4" /><path d="M4 20a8 8 0 0 1 16 0" />
            </svg>
          </div>
          <p className="font-bold text-brand-950">Meus dados</p>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">Veja as informações da sua conta e como falamos com você.</p>
          <span className="mt-3 inline-flex text-xs font-bold text-brand-700 group-hover:underline">Acessar →</span>
        </Link>

        <Link
          href="/calculadora"
          className="group rounded-2xl border border-sand-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-100 text-accent-700 ring-1 ring-accent-300/50">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
              <rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8" /><path d="M8 11h2m2 0h2m2 0h0M8 15h2m2 0h2" />
            </svg>
          </div>
          <p className="font-bold text-brand-950">Calculadora de materiais</p>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">Estime a quantidade ideal para sua obra antes de montar a lista.</p>
          <span className="mt-3 inline-flex text-xs font-bold text-brand-700 group-hover:underline">Usar calculadora →</span>
        </Link>
      </div>

      <div className="rounded-2xl border border-sand-200 bg-white/70 p-5 text-sm text-stone-600">
        <p className="font-bold text-brand-950">Precisa de ajuda?</p>
        <p className="mt-1">Fale com nossa equipe pelo WhatsApp para tirar dúvidas sobre produtos, entrega ou seu orçamento.</p>
        <a
          href="https://wa.me/551146089757"
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex text-sm font-bold text-brand-700 hover:underline"
        >
          Falar no WhatsApp
        </a>
      </div>
    </div>
  );
}
