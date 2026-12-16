import type { Metadata } from "next";
import { requireRole } from "@/lib/auth";
import { site } from "@/lib/site";
import { unidades } from "@/lib/data";

export const metadata: Metadata = { title: "TI · Configurações" };

export default async function ItConfiguracoesPage() {
  await requireRole(["it"], "/it/configuracoes");
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-brand-950">Configurações e integrações</h1>
        <p className="mt-1 text-sm text-stone-600">Parâmetros operacionais (WhatsApp por loja, flags, integrações). Edição persistida prevista na F4.</p>
      </header>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-black uppercase tracking-wide text-brand-700">Site / canais</p>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-stone-500">WhatsApp central</dt><dd className="font-semibold text-brand-950">{site.whatsappCentral}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-stone-500">E-mail</dt><dd className="font-semibold text-brand-950">{site.email}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-stone-500">AUTH_SECRET</dt><dd className="font-semibold text-brand-950">{process.env.AUTH_SECRET ? "configurado" : "não configurado (dev)"}</dd></div>
          </dl>
        </div>
        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-black uppercase tracking-wide text-brand-700">Feature flags (planejadas)</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-700">
            <li>• <b>client_view</b>: fundação ativa (rotas/guard)</li>
            <li>• <b>admin_view</b>: fundação ativa (leitura de seed)</li>
            <li>• <b>quote_persist_opt_in</b>: pendente (F2/F3)</li>
            <li>• <b>audit_logs</b>: pendente (F4)</li>
          </ul>
        </div>
      </div>
      <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-black uppercase tracking-wide text-brand-700">WhatsApp por unidade</p>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
          {unidades.map((u) => (
            <li key={u.id} className="rounded-xl bg-sand-50 p-3">
              <p className="font-bold text-brand-950">{u.nome}</p>
              <p className="text-stone-600">{u.whatsapp}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
