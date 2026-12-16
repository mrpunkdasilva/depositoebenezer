import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { logoutAction } from "@/app/(auth)/login/actions";

const links = [
  { href: "/conta", label: "Início" },
  { href: "/conta/orcamentos", label: "Meus orçamentos" },
  { href: "/conta/perfil", label: "Meus dados" },
];

export default async function ClientLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(["client"], "/conta");
  const firstName = user.name.trim().split(/\s+/)[0] || "Cliente";
  const initial = (user.name.trim()[0] || "C").toUpperCase();

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[radial-gradient(900px_400px_at_0%_-10%,rgba(236,194,48,0.12),transparent_60%),linear-gradient(to_bottom,#fbf8f3,#f5efe6)]">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-8 overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-sm backdrop-blur">
          <div className="flex flex-col gap-4 border-b border-sand-200/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-950 text-lg font-black text-white shadow-md shadow-brand-900/20">
                {initial}
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.16em] text-brand-700">Minha conta</p>
                <p className="text-lg font-black tracking-tight text-brand-950">Olá, {firstName}</p>
                <p className="text-xs text-stone-500">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/catalogo"
                className="inline-flex h-10 items-center rounded-xl bg-brand-800 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700"
              >
                Novo orçamento
              </Link>
              <form action={logoutAction}>
                <button className="inline-flex h-10 items-center rounded-xl border border-sand-300 bg-white px-4 text-sm font-bold text-stone-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700">
                  Sair
                </button>
              </form>
            </div>
          </div>
          <nav className="flex flex-wrap gap-1 p-2 sm:px-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-xl px-3.5 py-2 text-sm font-bold text-stone-600 transition hover:bg-brand-50 hover:text-brand-900"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/"
              className="rounded-xl px-3.5 py-2 text-sm font-bold text-stone-500 transition hover:bg-sand-100 hover:text-brand-900"
            >
              Voltar ao site
            </Link>
          </nav>
        </div>
        {children}
      </div>
    </div>
  );
}
