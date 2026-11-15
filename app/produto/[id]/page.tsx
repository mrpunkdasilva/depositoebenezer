import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoria, getProduto, produtos } from "@/lib/data";
import { formatPreco } from "@/lib/format";
import { Container, Badge } from "@/components/ui";
import { ProductActions } from "@/components/product-actions";
import { ProductCard } from "@/components/product-card";
import { SelectedUnitSummary, UnitSelector } from "@/components/unit-selector";
import {
  IconCheck,
  IconStore,
  IconTruck,
  IconWhatsApp,
} from "@/components/icons";

interface ProdutoPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return produtos.map((produto) => ({ id: produto.id }));
}

export async function generateMetadata({
  params,
}: ProdutoPageProps): Promise<Metadata> {
  const { id } = await params;
  const produto = getProduto(id);

  if (!produto) {
    return { title: "Produto não encontrado" };
  }

  return {
    title: produto.nome,
    description: `${produto.descricao} Preço de referência e disponibilidade confirmados pela loja.`,
    alternates: { canonical: `/produto/${produto.id}` },
    openGraph: {
      title: produto.nome,
      description: produto.descricao,
    },
  };
}

export default async function ProdutoPage({ params }: ProdutoPageProps) {
  const { id } = await params;
  const produto = getProduto(id);

  if (!produto) notFound();

  const categoria = getCategoria(produto.categoria);
  const relacionados = produtos
    .filter(
      (item) => item.categoria === produto.categoria && item.id !== produto.id,
    )
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: produto.nome,
    description: produto.descricao,
    category: categoria.nome,
    brand: { "@type": "Brand", name: "Depósito Ebenezer" },
    ...(produto.preco !== null
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "BRL",
            price: produto.preco,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="py-8 sm:py-10">
        <Container>
          <nav className="flex flex-wrap items-center gap-x-1 gap-y-1 text-xs font-semibold text-stone-500">
            <Link href="/" className="hover:text-brand-800">
              Início
            </Link>
            <span className="px-1.5">/</span>
            <Link href="/catalogo" className="hover:text-brand-800">
              Catálogo
            </Link>
            <span className="px-0.5">/</span>
            <span className="break-words text-stone-700">{produto.nome}</span>
          </nav>

          <div className="mt-6 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
            <div>
              <div
                className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-sand-200"
                style={{
                  background: `linear-gradient(135deg, ${categoria.corClara} 0%, #ffffff 100%)`,
                }}
              >
                <span
                  className="text-[7rem] font-black tracking-tighter opacity-15 sm:text-[10rem]"
                  style={{ color: categoria.cor }}
                  aria-hidden
                >
                  {produto.nome.slice(0, 2).toUpperCase()}
                </span>
                <span
                  className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black uppercase tracking-wide"
                  style={{ color: categoria.cor }}
                >
                  {categoria.nome}
                </span>
              </div>
              <p className="mt-2 text-center text-[11px] text-stone-400">
                Imagem ilustrativa. Consulte a loja para detalhes do produto.
              </p>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{categoria.nome}</Badge>
                {produto.destaque ? (
                  <Badge tone="accent">Mais pedido</Badge>
                ) : null}
              </div>

              <h1 className="mt-3 text-3xl font-black tracking-tight text-brand-950 sm:text-4xl">
                {produto.nome}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                {produto.descricao}
              </p>

              <div className="mt-6 rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-stone-400">
                  {produto.preco === null
                    ? "Preço sob consulta"
                    : "Preço de referência"}
                </p>
                <p className="mt-1 text-3xl font-black text-brand-900">
                  {formatPreco(produto.preco)}
                </p>
                <p className="text-xs font-semibold text-stone-500">
                  por {produto.unidade}
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-stone-400">
                  {produto.preco === null
                    ? "Consulte preço e disponibilidade com a loja."
                    : "Preço de referência. A loja confirma disponibilidade e entrega."}
                </p>
              </div>

              <div className="mt-5">
                <ProductActions produto={produto} />
              </div>

              <div className="mt-6 rounded-2xl border border-sand-200 bg-sand-50 p-4">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-brand-700">
                  Loja deste orçamento
                </p>
                <div className="mt-2 max-w-xs">
                  <UnitSelector />
                </div>
                <SelectedUnitSummary className="mt-2" />
              </div>

              <ul className="mt-6 grid gap-2 text-xs font-semibold text-stone-600 sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <IconStore className="h-4 w-4 text-brand-700" />
                  Retirada na loja
                </li>
                <li className="flex items-center gap-2">
                  <IconTruck className="h-4 w-4 text-brand-700" />
                  Consulte entrega
                </li>
                <li className="flex items-center gap-2">
                  <IconWhatsApp className="h-4 w-4 text-brand-700" />
                  Atendimento humano
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-brand-700" />
                  Pagamento a combinar
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {relacionados.length > 0 ? (
        <section className="border-t border-sand-200 bg-white py-12">
          <Container>
            <h2 className="text-2xl font-black tracking-tight text-brand-950">
              Mais materiais da categoria {categoria.nome}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
              {relacionados.map((item) => (
                <ProductCard key={item.id} produto={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
