import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { produtos, unidades } from "@/lib/data";
import { Container, SectionTitle, Badge, ButtonLink } from "@/components/ui";
import { SelectedUnitSummary, UnitSelector } from "@/components/unit-selector";
import { HomeCategories } from "@/components/home-categories";
import { ProductCard } from "@/components/product-card";
import { UnitCard } from "@/components/unit-card";
import {
  IconArrowRight,
  IconCalculator,
  IconCheck,
  IconStore,
  IconTruck,
  IconWhatsApp,
} from "@/components/icons";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const ANO_ATUAL = new Date().getFullYear();

const destaques = produtos.filter((produto) => produto.destaque).slice(0, 8);
const listaDestaques = destaques.length > 0 ? destaques : produtos.slice(0, 8);

const passos = [
  {
    titulo: "Escolha a loja que vai te atender",
    texto: "Assim o orçamento já chega na unidade certa.",
  },
  {
    titulo: "Monte sua lista sem compromisso",
    texto: "Adicione os materiais e ajuste as quantidades.",
  },
  {
    titulo: "Receba o orçamento no WhatsApp",
    texto: "A loja confirma preço, disponibilidade e entrega.",
  },
];

const beneficios = [
  {
    titulo: "Desde 2011",
    texto: "Ao lado de quem constrói em Francisco Morato.",
  },
  { titulo: "3 lojas", texto: "Parque Belém, Belém Capela e Jardim Silvia." },
  {
    titulo: `${site.notaGoogle.toFixed(1).replace(".", ",")} no Google`,
    texto: `Mais de ${Math.floor((site.avaliacoesGoogle + site.avaliacoes2pos) / 10) * 10} avaliações de clientes.`,
  },
  {
    titulo: "Atendimento humano",
    texto: "Fale direto com a loja, sem robô.",
  },
];

const bairros = [
  "Parque Belém",
  "Belém Capela",
  "Jardim Silvia",
  "Jardim Vassouras",
  "Vila Belém",
  "Centro",
  "Jardim Cruzeiro",
  "Jardim Maria Luiza",
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
          aria-hidden
        />
        <div
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl"
          aria-hidden
        />

        <Container className="relative grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
          <div>
            <Badge tone="accent">Desde {site.desde} · 3 lojas</Badge>
            <h1 className="mt-4 max-w-2xl text-balance text-3xl font-black leading-[1.05] tracking-tight sm:text-5xl">
              Monte sua lista.{" "}
              <span className="text-accent-300">
                Receba o orçamento no WhatsApp.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-brand-100/80 sm:text-base">
              Material de construção para obra e reforma em {site.cidade}, com
              preço de loja e atendimento de quem entende de obra. Desde{" "}
              {site.desde}.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/catalogo"
                className="inline-flex items-center gap-2 rounded-full bg-accent-400 px-5 py-3 text-sm font-black text-brand-950 shadow-sm transition hover:bg-accent-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-300/50"
              >
                Montar minha lista
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/${site.whatsappCentral}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <IconWhatsApp className="h-4 w-4" />
                Falar com a loja
              </a>
            </div>

            <dl className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div>
                <dt className="text-[10px] font-black uppercase tracking-[0.16em] text-brand-300">
                  No mercado
                </dt>
                <dd className="mt-1 text-xl font-black sm:text-2xl">
                  {ANO_ATUAL - site.desde}+ anos
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-black uppercase tracking-[0.16em] text-brand-300">
                  Lojas
                </dt>
                <dd className="mt-1 text-xl font-black sm:text-2xl">
                  {unidades.length}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-black uppercase tracking-[0.16em] text-brand-300">
                  Google
                </dt>
                <dd className="mt-1 text-xl font-black sm:text-2xl">
                  {site.notaGoogle.toFixed(1).replace(".", ",")}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl bg-white p-5 text-stone-800 shadow-2xl sm:p-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-700">
              Seu orçamento
            </p>
            <h2 className="mt-2 text-xl font-black text-brand-950">
              Escolha a loja que vai te atender
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              A lista vai direto para o WhatsApp da unidade escolhida.
            </p>

            <div className="mt-4">
              <UnitSelector />
            </div>
            <SelectedUnitSummary className="mt-3" />

            <ol className="mt-5 space-y-3">
              {passos.map((passo, indice) => (
                <li key={passo.titulo} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[11px] font-black text-brand-800">
                    {indice + 1}
                  </span>
                  <div>
                    <p className="text-sm font-black text-brand-950">
                      {passo.titulo}
                    </p>
                    <p className="text-xs leading-relaxed text-stone-500">
                      {passo.texto}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <ButtonLink href="/catalogo" className="mt-5 w-full">
              Montar minha lista
              <IconArrowRight className="h-4 w-4" />
            </ButtonLink>
            <p className="mt-2 text-center text-[10px] text-stone-400">
              Sem cadastro. Você revisa a lista antes de enviar.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-sand-200 bg-white">
        <Container className="grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {beneficios.map((beneficio) => (
            <div key={beneficio.titulo} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <IconCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-black text-brand-950">
                  {beneficio.titulo}
                </p>
                <p className="text-xs leading-relaxed text-stone-500">
                  {beneficio.texto}
                </p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow="Categorias"
              title="Do alicerce ao acabamento"
              description="Encontre o material por etapa da obra. Se não achar, é só chamar no WhatsApp."
            />
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-900"
            >
              Ver catálogo completo
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7">
            <HomeCategories produtos={produtos} />
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow="Mais pedidos"
              title="Materiais que não podem faltar"
              description="Preços de referência para você começar a lista. A loja confirma o valor final."
            />
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-900"
            >
              Ver todos
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {listaDestaques.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-900 py-12 text-white sm:py-14">
        <Container className="grid gap-6 md:grid-cols-[1.4fr_auto] md:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-300">
              Calculadora de materiais
            </p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              Não sabe quanto comprar?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-100/80">
              Informe a área da parede e estime tijolo, bloco, cimento, areia e
              argamassa com margem de perda. Depois é só adicionar a lista ao
              orçamento.
            </p>
          </div>
          <Link
            href="/calculadora"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-400 px-5 py-3 text-sm font-black text-brand-950 transition hover:bg-accent-300"
          >
            <IconCalculator className="h-4 w-4" />
            Calcular agora
          </Link>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <SectionTitle
            eyebrow="Onde estamos"
            title="Três lojas para atender você"
            description="Escolha a unidade mais próxima. O orçamento sai direto no WhatsApp da loja."
          />
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {unidades.map((unidade) => (
              <UnitCard key={unidade.id} unidade={unidade} />
            ))}
          </div>
          <div className="mt-6">
            <ButtonLink href="/unidades" variant="secondary">
              Ver endereços e horários
              <IconStore className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionTitle
              eyebrow="Depósito Ebenezer"
              title="Materiais de construção em Francisco Morato"
              description="Desde 2011, o Depósito Ebenezer atende obras e reformas em Francisco Morato e região. São três lojas com atendimento de balcão, retirada e consulta de disponibilidade pelo WhatsApp."
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-stone-600">
              <p>
                No catálogo você encontra itens para começar a obra: cimento CP
                II, areia média, tijolo baiano, bloco de concreto, argamassa e
                telha. Para a parte elétrica e hidráulica, há fios, cabos,
                disjuntores, tomadas, tubos, conexões e caixa d&apos;água.
              </p>
              <p>
                Na etapa de acabamento, tintas, massas, rolos, pincéis,
                fechaduras, pregos e parafusos completam a lista. Se o material
                não estiver no catálogo, envie uma mensagem: a equipe verifica
                disponibilidade e condição de entrega.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800">
                <IconTruck className="h-3.5 w-3.5" />
                Consulte entrega
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800">
                <IconStore className="h-3.5 w-3.5" />
                Retirada na loja
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800">
                <IconWhatsApp className="h-3.5 w-3.5" />
                Atendimento humano
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-sand-200 bg-sand-50 p-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-700">
              Região atendida
            </p>
            <h3 className="mt-2 text-lg font-black text-brand-950">
              Bairros e entorno
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-stone-600">
              {bairros.map((bairro) => (
                <li key={bairro} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                  {bairro}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-stone-500">
              Não encontrou seu bairro? Fale com a loja para confirmar a
              cobertura e o valor do frete.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="overflow-hidden rounded-3xl bg-brand-800 px-6 py-10 text-white sm:px-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-300">
                  Comece agora
                </p>
                <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                  Sua lista pronta, sem sair de casa
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-100/80">
                  Adicione os materiais, escolha entrega ou retirada e envie a
                  lista para a loja. A loja confirma preço e disponibilidade.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/catalogo"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-400 px-5 py-3 text-sm font-black text-brand-950 transition hover:bg-accent-300"
                >
                  Montar minha lista
                  <IconArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/orcamento"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Meu orçamento
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
