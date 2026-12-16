import type { Metadata } from "next";
import Link from "next/link";
import { produtos, unidades } from "@/lib/data";
import { requireRole } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminDashboardPage() {
  await requireRole(["admin", "it"], "/admin");
  const destaques = produtos.filter((p) => p.destaque).length;
  const sobConsulta = produtos.filter((p) => p.preco === null).length;

  const cards = [
    { href: "/admin/produtos", label: "Produtos", value: String(produtos.length), desc: `${destaques} em destaque · ${sobConsulta} sob consulta` },
    { href: "/admin/unidades", label: "Unidades", value: String(unidades.length), desc: "Lojas, endereço, horário e WhatsApp" },
    { href: "/admin/orcamentos", label: "Orçamentos", value: "—", desc: "Fila/registros (persistência na evolução)" },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-brand-950">Dashboard operacional</h1>
        <p className="mt-1 text-sm text-stone-600">Visão geral de catálogo, unidades e orçamentos (admin/it).</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm hover:border-brand-300">
            <p className="text-xs font-black uppercase tracking-wide text-brand-700">{c.label}</p>
            <p className="mt-1 text-3xl font-black text-brand-950">{c.value}</p>
            <p className="mt-1 text-sm text-stone-600">{c.desc}</p>
          </Link>
        ))}
      </div>
      <p className="rounded-xl border border-sand-200 bg-sand-50 p-4 text-xs leading-relaxed text-stone-600">
        F3: CRUD de produtos/unidades e gestão de orçamentos com persistência em banco. Nesta fundação os dados exibidos vêm do seed/JSON atual.
      </p>
    </div>
  );
}
