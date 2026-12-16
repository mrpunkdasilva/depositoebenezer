import type { Metadata } from "next";
import { requireRole } from "@/lib/auth";
import { listUsersSafe, roleLabel } from "@/lib/auth/users";

export const metadata: Metadata = { title: "TI · Usuários" };

export default async function ItUsuariosPage() {
  await requireRole(["it"], "/it/usuarios");
  const users = await listUsersSafe();
  const fonte = process.env.MONGODB_URI ? "MongoDB" : "seed/env (AUTH_USERS_JSON)";
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-brand-950">Usuários e papéis</h1>
        <p className="mt-1 text-sm text-stone-600">Fonte atual: <b>{fonte}</b>. Usuários demo são semeados automaticamente na primeira conexão quando a coleção está vazia.</p>
      </header>
      <div className="overflow-x-auto rounded-2xl border border-sand-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-sand-50 text-xs font-black uppercase tracking-wide text-stone-500">
            <tr><th className="px-4 py-3">Nome</th><th className="px-4 py-3">E-mail</th><th className="px-4 py-3">Papéis</th><th className="px-4 py-3">ID</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-sand-100">
                <td className="px-4 py-3 font-semibold text-brand-950">{u.name}</td>
                <td className="px-4 py-3 text-stone-700">{u.email}</td>
                <td className="px-4 py-3">{u.roles.map((r) => <span key={r} className="mr-1 rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-bold text-brand-800">{roleLabel(r)}</span>)}</td>
                <td className="px-4 py-3 font-mono text-xs text-stone-500">{u.id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="rounded-xl border border-sand-200 bg-sand-50 p-4 text-xs leading-relaxed text-stone-600">
        F4: alta/edição de usuários, atribuição de papéis, convites e auditoria de mudanças — com verificação server-side e (se Supabase) políticas RLS.
      </p>
    </div>
  );
}
