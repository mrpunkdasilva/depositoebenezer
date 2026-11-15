import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";
import { unidades } from "@/lib/data";
import { Container, SectionTitle, ButtonLink } from "@/components/ui";
import { UnitCard } from "@/components/unit-card";
import {
  IconArrowRight,
  IconCheck,
  IconStore,
  IconWhatsApp,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Sobre o Depósito Ebenezer",
  description:
    "Conheça a história do Depósito Ebenezer, loja de materiais de construção em Francisco Morato desde 2011, com 3 unidades de atendimento.",
  alternates: { canonical: "/sobre" },
};

const valores = [
  {
    titulo: "Atendimento próximo",
    texto:
      "A equipe conhece o material e ajuda a resolver a lista da obra, do básico ao acabamento.",
  },
  {
    titulo: "Preço de loja",
    texto:
      "Compra direta, variedade de marcas e condições para quem está construindo ou reformando.",
  },
  {
    titulo: "Três endereços",
    texto:
      "Parque Belém, Belém Capela e Jardim Silvia para facilitar a retirada e o atendimento.",
  },
  {
    titulo: "Orçamento direto no WhatsApp",
    texto: "Monte a lista no site e envie pronta para a loja.",
  },
];

const marcos = [
  {
    titulo: "2011",
    texto: `Início das atividades em ${site.cidade}, com atendimento de balcão e venda de materiais básicos para construção.`,
  },
  {
    titulo: "Expansão",
    texto:
      "A rede cresceu e hoje soma três unidades, atendendo obras e reformas em bairros da cidade e região.",
  },
  {
    titulo: "Hoje",
    texto:
      "Catálogo online, calculadora de materiais e orçamento pelo WhatsApp para agilizar a compra.",
  },
];

export default function SobrePage() {
  const base = getSiteUrl().replace(/\/$/, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.nome,
    legalName: site.razaoSocial,
    taxID: site.cnpj,
    url: base,
    email: site.email,
    foundingDate: String(site.desde),
    sameAs: [site.instagram, site.facebook],
    location: unidades.map((unidade) => ({
      "@type": "HardwareStore",
      name: `${site.nome} — ${unidade.nome}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: unidade.endereco,
        addressLocality: unidade.cidade,
        addressRegion: unidade.uf,
        postalCode: unidade.cep,
        addressCountry: "BR",
      },
      telephone: unidade.telefone,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-brand-900 bg-brand-950 py-10 text-white sm:py-12">
        <Container>
          <nav className="text-xs font-semibold text-brand-300">
            <Link href="/" className="hover:text-white">
              Início
            </Link>
            <span className="px-1.5">/</span>
            <span className="text-brand-100">Sobre</span>
          </nav>
          <h1 className="mt-3 max-w-3xl text-balance text-3xl font-black tracking-tight sm:text-4xl">
            Desde {site.desde}, ao lado de quem constrói em {site.cidade}.
          </h1>
          <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-brand-100/80 sm:text-base">
            Uma loja de bairro, três endereços e o mesmo jeito de atender: gente
            que conhece o material e ajuda a resolver a lista da obra.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionTitle
              eyebrow="Nossa história"
              title="Construir junto com a cidade"
              description="A rotina de quem vende material de construção é feita de obra que começa cedo, pedreiro que precisa de resposta rápida e cliente que quer saber o preço certo."
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-stone-600">
              <p>
                O Depósito Ebenezer começou com o atendimento de balcão,
                vendendo cimento, areia, tijolo e o que a obra pedia naquele
                dia. Com o tempo, a variedade cresceu e a rede passou a operar
                em três endereços dentro de {site.cidade}.
              </p>
              <p>
                A proposta continua a mesma: atender bem, explicar o material e
                ajudar o cliente a comprar o que realmente precisa. O site chega
                para deixar essa conversa mais rápida: você monta a lista,
                confere os itens e envia para a loja escolhida.
              </p>
              <p>
                Se o material não estiver no catálogo, fale com a equipe. A loja
                verifica disponibilidade, condição de pagamento e entrega.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/catalogo">
                Ver catálogo
                <IconArrowRight className="h-4 w-4" />
              </ButtonLink>
              <a
                href={`https://wa.me/${site.whatsappCentral}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-3 text-sm font-bold text-brand-800 transition hover:border-brand-300 hover:bg-brand-50"
              >
                <IconWhatsApp className="h-4 w-4" />
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-brand-700">
              Linha do tempo
            </h2>
            <ol className="mt-4 space-y-5">
              {marcos.map((marco) => (
                <li key={marco.titulo} className="relative pl-5">
                  <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-brand-500 ring-4 ring-brand-50" />
                  <p className="text-sm font-black text-brand-950">
                    {marco.titulo}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">
                    {marco.texto}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="border-y border-sand-200 bg-white py-12">
        <Container>
          <SectionTitle
            eyebrow="O que importa"
            title="Nosso jeito de atender"
            align="center"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((valor) => (
              <div
                key={valor.titulo}
                className="rounded-2xl border border-sand-200 bg-sand-50 p-5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                  <IconCheck className="h-4 w-4" />
                </span>
                <h3 className="mt-3 text-sm font-black text-brand-950">
                  {valor.titulo}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-500">
                  {valor.texto}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-14">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow="Nossas unidades"
              title="Onde o Ebenezer está"
            />
            <Link
              href="/unidades"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-900"
            >
              Ver endereços e horários
              <IconStore className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {unidades.map((unidade) => (
              <UnitCard key={unidade.id} unidade={unidade} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
