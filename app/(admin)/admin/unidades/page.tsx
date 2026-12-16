import type { Metadata } from "next";
import { unidades } from "@/lib/data";
import { requireRole } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin · Unidades" };

export default async function AdminUnidadesPage() {
  await requireRole(["admin", "it"], "/admin/unidades");
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-brand-950">Unidades</h1>
        <p className="mt-1 text-sm text-stone-600">Lojas/endereços/WhatsApp (seed/JSON). Edição operacional prevista na F3.</p>
      </header>
      <div className="grid gap-4">
        {unidades.map((u) => (
          <div key={u.id} className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs font-black uppercase tracking-wide text-brand-700">{u.id}{u.principal ? " · principal" : ""}</p>
                <h2 className="text-lg font-black text-brand-950">{u.nome}</h2>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${u.status === "confirmado" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>{u.status}</span>
            </div>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div><dt className="text-xs font-black uppercase tracking-wide text-stone-500">Endereço</dt><dd className="text-stone-700">{u.endereco} — {u.bairro}, {u.cidade}/{u.uf} · {u.cep}</dd></div>
              <div><dt className="text-xs font-black uppercase tracking-wide text-stone-500">Contato</dt><dd className="text-stone-700">{u.telefone} · WhatsApp {u.whatsapp}</dd></div>
              <div className="sm:col-span-2"><dt className="text-xs font-black uppercase tracking-wide text-stone-500">Horário</dt><dd className="text-stone-700">{u.horario}</dd></div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
