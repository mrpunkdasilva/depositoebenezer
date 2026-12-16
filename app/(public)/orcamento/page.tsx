import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import { QuoteView } from "@/components/quote-view";

export const metadata: Metadata = {
  title: "Meu orçamento",
  description:
    "Revise os materiais, ajuste as quantidades e envie a lista para a loja pelo WhatsApp.",
  robots: { index: false, follow: false },
};

export default function OrcamentoPage() {
  return (
    <>
      <section className="border-b border-sand-200 bg-white py-8">
        <Container>
          <nav className="text-xs font-semibold text-stone-500">
            <Link href="/" className="hover:text-brand-800">
              Início
            </Link>
            <span className="px-1.5">/</span>
            <span className="text-stone-700">Orçamento</span>
          </nav>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-brand-950">
            Meu orçamento
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
            Confira os materiais e quantidades. A lista fica salva neste
            navegador para você continuar depois.
          </p>
        </Container>
      </section>

      <section className="py-8 sm:py-10">
        <Container>
          <QuoteView />
        </Container>
      </section>
    </>
  );
}
