import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Container } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Acesso não autorizado",
  robots: { index: false, follow: false },
};

export default async function UnauthorizedPage() {
  await connection();
  const user = await getCurrentUser();
  return (
    <section className="py-16">
      <Container className="max-w-xl text-center">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-700">Acesso restrito</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-brand-950">Você não tem permissão para acessar esta área</h1>
        <p className="mt-3 text-sm leading-relaxed text-stone-600">
          {user
            ? `Sua conta (${user.email}) não possui o papel necessário para esta view.`
            : "Faça login com uma conta autorizada para continuar."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-brand-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700">Ir para o início</Link>
          <Link href="/login" className="rounded-full border border-sand-300 px-5 py-2.5 text-sm font-bold text-brand-900 hover:bg-sand-50">Trocar conta</Link>
        </div>
      </Container>
    </section>
  );
}
