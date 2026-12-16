import type { Metadata } from "next";
import { requireRole } from "@/lib/auth";

export const metadata: Metadata = { title: "TI · Auditoria" };

export default async function ItAuditoriaPage() {
  await requireRole(["it"], "/it/auditoria");
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-brand-950">Auditoria e saúde</h1>
        <p className="mt-1 text-sm text-stone-600">Trilha de ações, logs e status operacional (F4).</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm"><p className="text-xs font-black uppercase tracking-wide text-stone-500">Aplicação</p><p className="mt-1 text-lg font-black text-green-700">Operacional</p><p className="text-xs text-stone-500">Rotas públicas e guards ativos</p></div>
        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm"><p className="text-xs font-black uppercase tracking-wide text-stone-500">Auth/RBAC</p><p className="mt-1 text-lg font-black text-brand-900">Fundação</p><p className="text-xs text-stone-500">Sessão cookie HMAC, roles seed/env</p></div>
        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm"><p className="text-xs font-black uppercase tracking-wide text-stone-500">Auditoria</p><p className="mt-1 text-lg font-black text-stone-700">Pendente</p><p className="text-xs text-stone-500">Entidade <code>audit_logs</code> (F4)</p></div>
      </div>
      <div className="rounded-2xl border border-dashed border-sand-300 bg-white p-8 text-center">
        <p className="font-black text-brand-950">Nenhum evento de auditoria registrado</p>
        <p className="mx-auto mt-2 max-w-lg text-sm text-stone-600">A coleta de trilha (ator, ação, entidade, antes/depois) e observabilidade unificada serão conectadas na F4/hardening, com cuidado LGPD (sem PII sensível em logs).</p>
      </div>
    </div>
  );
}
