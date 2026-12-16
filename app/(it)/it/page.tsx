import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth";

export const metadata: Metadata = { title: "TI" };

export default async function ItDashboardPage() {
  await requireRole(["it"], "/it");
  const cards = [
    { href: "/it/usuarios", label: "Usuários e papéis", desc: "Gestão de acessos (client/admin/it)." },
    { href: "/it/configuracoes", label: "Configurações", desc: "WhatsApp por loja, integrações e feature flags." },
    { href: "/it/auditoria", label: "Auditoria e saúde", desc: "Logs, trilha de ações e status do sistema." },
  ];
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-brand-950">Painel técnico</h1>
        <p className="mt-1 text-sm text-stone-600">Operação, configurações e governança (acesso exclusivo TI).</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm hover:border-brand-300">
            <p className="text-xs font-black uppercase tracking-wide text-brand-700">TI</p>
            <p className="mt-1 font-bold text-brand-950">{c.label}</p>
            <p className="mt-1 text-sm text-stone-600">{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
