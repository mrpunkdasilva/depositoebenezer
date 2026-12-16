import type { Metadata } from "next";
import { requireRole } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin · Orçamentos" };

export default async function AdminOrcamentosPage() {
  await requireRole(["admin", "it"], "/admin/orcamentos");
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-brand-950">Orçamentos</h1>
        <p className="mt-1 text-sm text-stone-600">Fila e acompanhamento operacional de orçamentos registrados.</p>
      </header>
      <div className="rounded-2xl border border-dashed border-sand-300 bg-white p-8 text-center">
        <p className="font-black text-brand-950">Sem orçamentos registrados</p>
        <p className="mx-auto mt-2 max-w-lg text-sm text-stone-600">
          No fluxo atual os orçamentos são enviados via WhatsApp (sem persistência no servidor). O registro com opt-in no envio e a gestão por status/unidade serão implementados na evolução (F2/F3, entidades <code>quotes</code>/<code>quote_items</code>).
        </p>
      </div>
    </div>
  );
}
