import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import { QuoteForm } from "@/components/quote-form";

export const metadata: Metadata = {
  title: "Enviar lista para orçamento",
  description: "Envie sua lista de materiais para a loja pelo WhatsApp.",
  robots: { index: false, follow: false },
};

export default function EnviarPage() {
  return (
    <>
      <section className="border-b border-sand-200 bg-white py-8">
        <Container>
          <nav className="text-xs font-semibold text-stone-500">
            <Link href="/" className="hover:text-brand-800">
              Início
            </Link>
            <span className="px-1.5">/</span>
            <Link href="/orcamento" className="hover:text-brand-800">
              Orçamento
            </Link>
            <span className="px-1.5">/</span>
            <span className="text-stone-700">Enviar</span>
          </nav>
          <h1 className="mt-3 text-balance text-3xl font-black tracking-tight text-brand-950">
            Enviar lista para orçamento
          </h1>
          <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-stone-600">
            Preencha só o essencial. O WhatsApp abrirá com a lista pronta para
            você conferir e enviar à loja escolhida.
          </p>
        </Container>
      </section>

      <section className="py-8 sm:py-10">
        <Container>
          <QuoteForm />
        </Container>
      </section>
    </>
  );
}
