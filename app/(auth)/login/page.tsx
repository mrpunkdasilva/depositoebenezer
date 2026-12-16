import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Container } from "@/components/ui";
import { LoginForm } from "@/components/auth/login-form";
import { getCurrentUser } from "@/lib/auth";
import { IconCheck, IconWhatsApp } from "@/components/icons";

export const metadata: Metadata = {
  title: "Entrar ou criar conta",
  robots: { index: false, follow: false },
};

const beneficios = [
  "Salve seus orçamentos e consulte quando quiser",
  "Acompanhe seu histórico em um só lugar",
  "Continue enviando pelo WhatsApp, como sempre",
];

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  await connection();
  const user = await getCurrentUser();
  const params = await searchParams;
  const nextPath = params.next && params.next.startsWith("/") ? params.next : "/";

  if (user) redirect(nextPath);

  return (
    <section className="relative min-h-[calc(100dvh-4rem)] overflow-hidden bg-[radial-gradient(1200px_600px_at_-10%_-20%,rgba(236,194,48,0.18),transparent_60%),radial-gradient(900px_500px_at_110%_10%,rgba(38,85,145,0.16),transparent_55%),linear-gradient(to_bottom,#fbf8f3,#f5efe6)] py-10 sm:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(13,34,64,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(13,34,64,0.06)_1px,transparent_1px)] [background-size:36px_36px]" />
      <Container className="relative grid max-w-5xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="lg:pr-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200/70 bg-white/70 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-brand-800 shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
            Minha conta
          </span>
          <h1 className="mt-4 text-balance text-3xl font-black tracking-tight text-brand-950 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
            Acesse ou crie sua conta no Depósito Ebenezer
          </h1>
          <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-stone-600 sm:text-base">
            Entre para salvar seus orçamentos e acompanhar seu histórico. Prefere rapidez? Continue como visitante e envie sua lista pelo WhatsApp — sem precisar de login.
          </p>

          <ul className="mt-7 space-y-3">
            {beneficios.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/60 bg-white/50 p-3 text-sm text-stone-700 shadow-sm backdrop-blur-sm"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-700 to-brand-900 text-white shadow-sm">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-white/80 px-4 py-2.5 text-sm font-bold text-brand-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:shadow"
            >
              Continuar sem login
            </Link>
            <a
              href="https://wa.me/551146089757"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-white/80 px-4 py-2.5 text-sm font-bold text-brand-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:shadow"
            >
              <IconWhatsApp className="h-4 w-4 text-[#25D366]" />
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="relative">
          <div aria-hidden className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-accent-300/40 via-transparent to-brand-700/20 blur-xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/90 p-6 shadow-[0_20px_60px_-20px_rgba(13,34,64,0.35)] backdrop-blur sm:p-8">
            <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-300/20 blur-2xl" />
            <div className="relative mb-6">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-950 text-white shadow-md shadow-brand-900/20">
                <span className="text-sm font-black">E</span>
              </div>
              <h2 className="text-lg font-black tracking-tight text-brand-950">Bem-vindo(a)</h2>
              <p className="mt-1 text-sm text-stone-500">Entre com sua conta ou crie uma nova em segundos.</p>
            </div>
            <LoginForm nextPath={nextPath} />
            <p className="mt-6 border-t border-sand-200 pt-4 text-center text-xs text-stone-500">
              <Link href="/" className="font-semibold text-brand-700 transition hover:text-brand-900 hover:underline">
                ← Voltar ao site
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
