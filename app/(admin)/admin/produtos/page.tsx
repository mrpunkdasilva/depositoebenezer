import type { Metadata } from "next";
import { produtos, CATEGORIAS } from "@/lib/data";
import { requireRole } from "@/lib/auth";
import { formatPreco } from "@/lib/format";

export const metadata: Metadata = { title: "Admin · Produtos" };

export default async function AdminProdutosPage() {
  await requireRole(["admin", "it"], "/admin/produtos");
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-brand-950">Produtos</h1>
        <p className="mt-1 text-sm text-stone-600">Catálogo atual (seed/JSON). CRUD e persistência em banco previstos na F3.</p>
      </header>
      <div className="overflow-x-auto rounded-2xl border border-sand-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-sand-50 text-xs font-black uppercase tracking-wide text-stone-500">
            <tr><th className="px-4 py-3">Produto</th><th className="px-4 py-3">Categoria</th><th className="px-4 py-3">Unidade</th><th className="px-4 py-3">Preço</th><th className="px-4 py-3">Destaque</th></tr>
          </thead>
          <tbody>
            {produtos.map((p) => {
              const cat = CATEGORIAS.find((c) => c.id === p.categoria);
              return (
                <tr key={p.id} className="border-t border-sand-100">
                  <td className="px-4 py-3 font-semibold text-brand-950">{p.nome}<div className="text-[11px] font-normal text-stone-500">{p.id}</div></td>
                  <td className="px-4 py-3 text-stone-600">{cat?.nome ?? p.categoria}</td>
                  <td className="px-4 py-3 text-stone-600">{p.unidade}</td>
                  <td className="px-4 py-3 text-stone-700">{formatPreco(p.preco)}</td>
                  <td className="px-4 py-3">{p.destaque ? <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-bold text-brand-800">Sim</span> : <span className="text-stone-400">—</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
