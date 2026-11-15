import type { Metadata } from "next";
import Link from "next/link";
import { produtos } from "@/lib/data";
import { Container } from "@/components/ui";
import { CatalogBrowser } from "@/components/catalog-browser";
import { UnitSelector } from "@/components/unit-selector";

export const metadata: Metadata = {
  title: "Catálogo de materiais para sua obra",
  description:
    "Consulte cimento, areia, tijolo, tintas, elétrica, hidráulica, ferragens, madeira e telhas. Monte sua lista e receba o orçamento pelo WhatsApp.",
  alternates: { canonical: "/catalogo" },
};

export default function CatalogoPage() {
  return (
    <>
      <section className="border-b border-brand-900 bg-brand-950 py-10 text-white sm:py-12">
        <Container>
          <div className="lg:grid lg:grid-cols-[1fr_20rem] lg:items-end lg:gap-8">
            <div>
              <nav className="flex flex-wrap items-center gap-x-1 gap-y-1 text-xs font-semibold text-brand-300">
                <Link href="/" className="hover:text-white">
                  Início
                </Link>
                <span className="px-0.5">/</span>
                <span className="text-brand-100">Catálogo</span>
              </nav>
              <h1 className="mt-3 text-balance text-3xl font-black tracking-tight sm:text-4xl">
                Catálogo de materiais para sua obra
              </h1>
              <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-brand-100/80 sm:text-base">
                Busque por nome ou categoria, ajuste as quantidades e monte sua
                lista. A loja confirma preço, disponibilidade e entrega.
              </p>
            </div>
            <div className="mt-5 w-full max-w-sm lg:mt-0 lg:justify-self-end">
              <UnitSelector tone="inverse" />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-10">
        <Container>
          <CatalogBrowser produtos={produtos} />
          <div className="mt-8 rounded-2xl border border-sand-200 bg-white p-4 text-sm leading-relaxed text-stone-600 sm:p-5">
            <p className="font-black text-brand-950">
              Não encontrou o material?
            </p>
            <p className="mt-1">
              O catálogo é uma amostra do que a loja trabalha. Envie a descrição
              do item pelo WhatsApp e a equipe confirma disponibilidade, preço e
              prazo.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
