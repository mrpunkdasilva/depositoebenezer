import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { logoutAction } from "@/app/(auth)/login/actions";

const links = [
  { href: "/it", label: "Painel TI" },
  { href: "/it/usuarios", label: "Usuários/Roles" },
  { href: "/it/configuracoes", label: "Configurações" },
  { href: "/it/auditoria", label: "Auditoria/Saúde" },
];

export default async function ItLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(["it"], "/it");
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sand-200 bg-white p-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.18em] text-brand-700">Operação técnica (TI)</p>
          <p className="text-sm font-bold text-brand-950">{user.name} · {user.email}</p>
        </div>
        <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-3 py-1.5 text-stone-600 hover:bg-brand-50 hover:text-brand-800">{l.label}</Link>
          ))}
          <Link href="/admin" className="rounded-full px-3 py-1.5 text-stone-600 hover:bg-brand-50 hover:text-brand-800">Admin</Link>
          <Link href="/" className="rounded-full px-3 py-1.5 text-stone-600 hover:bg-brand-50 hover:text-brand-800">Site</Link>
          <form action={logoutAction}><button className="rounded-full px-3 py-1.5 text-stone-600 hover:bg-red-50 hover:text-red-700">Sair</button></form>
        </nav>
      </div>
      {children}
    </div>
  );
}
