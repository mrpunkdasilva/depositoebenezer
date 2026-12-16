import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { logoutAction } from "@/app/(auth)/login/actions";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/produtos", label: "Produtos" },
  { href: "/admin/unidades", label: "Unidades" },
  { href: "/admin/orcamentos", label: "Orçamentos" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(["admin", "it"], "/admin");
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sand-200 bg-white p-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.18em] text-brand-700">Administração</p>
          <p className="text-sm font-bold text-brand-950">{user.name} · {user.roles.join(", ")}</p>
        </div>
        <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-3 py-1.5 text-stone-600 hover:bg-brand-50 hover:text-brand-800">{l.label}</Link>
          ))}
          {user.roles.includes("it") ? <Link href="/it" className="rounded-full px-3 py-1.5 text-stone-600 hover:bg-brand-50 hover:text-brand-800">TI</Link> : null}
          <Link href="/" className="rounded-full px-3 py-1.5 text-stone-600 hover:bg-brand-50 hover:text-brand-800">Site</Link>
          <form action={logoutAction}><button className="rounded-full px-3 py-1.5 text-stone-600 hover:bg-red-50 hover:text-red-700">Sair</button></form>
        </nav>
      </div>
      {children}
    </div>
  );
}
