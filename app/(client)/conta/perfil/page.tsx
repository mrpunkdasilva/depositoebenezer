import type { Metadata } from "next";
import { requireRole } from "@/lib/auth";

export const metadata: Metadata = { title: "Meus dados" };

export default async function PerfilPage() {
  const user = await requireRole(["client"], "/conta/perfil");
  const initial = (user.name.trim()[0] || "C").toUpperCase();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-brand-950">Meus dados</h1>
        <p className="mt-1 text-sm text-stone-600">Informações da sua conta no Depósito Ebenezer.</p>
      </header>

      <div className="max-w-xl overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm">
        <div className="flex items-center gap-4 border-b border-sand-200 bg-sand-50/60 p-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-950 text-xl font-black text-white shadow-md shadow-brand-900/20">
            {initial}
          </div>
          <div>
            <p className="text-lg font-black tracking-tight text-brand-950">{user.name}</p>
            <p className="text-sm text-stone-600">{user.email}</p>
          </div>
        </div>
        <dl className="grid gap-5 p-5 sm:grid-cols-2">
          <div>
            <dt className="text-[11px] font-black uppercase tracking-[0.14em] text-stone-500">Nome</dt>
            <dd className="mt-1 text-sm font-bold text-brand-950">{user.name}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-black uppercase tracking-[0.14em] text-stone-500">E-mail</dt>
            <dd className="mt-1 text-sm font-bold text-brand-950">{user.email}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[11px] font-black uppercase tracking-[0.14em] text-stone-500">Tipo de conta</dt>
            <dd className="mt-1 inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-800 ring-1 ring-brand-100">
              Cliente
            </dd>
          </div>
        </dl>
      </div>

      <div className="max-w-xl rounded-2xl border border-sand-200 bg-white/70 p-5 text-sm text-stone-600">
        <p className="font-bold text-brand-950">Precisa atualizar algo?</p>
        <p className="mt-1 leading-relaxed">Se quiser alterar seus dados de contato, fale com nossa equipe pelo WhatsApp e ajudamos você.</p>
        <a href="https://wa.me/551146089757" target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-bold text-brand-700 hover:underline">
          Falar no WhatsApp
        </a>
      </div>
    </div>
  );
}
