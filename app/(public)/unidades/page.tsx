import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";
import { unidades } from "@/lib/data";
import { Container, SectionTitle } from "@/components/ui";
import { UnitCard } from "@/components/unit-card";
import {
  IconCheck,
  IconStore,
  IconTruck,
  IconWhatsApp,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Lojas e endereços",
  description:
    "Endereços, telefones e horários das 3 lojas do Depósito Ebenezer em Francisco Morato: Parque Belém, Belém Capela e Jardim Silvia.",
  alternates: { canonical: "/unidades" },
};

const servicos = [
  {
    titulo: "Atendimento no balcão",
    texto: "Tire dúvidas e confira a disponibilidade com a equipe.",
    Icone: IconStore,
  },
  {
    titulo: "Retirada na loja",
    texto: "Compre pelo WhatsApp e combine a retirada na unidade escolhida.",
    Icone: IconCheck,
  },
  {
    titulo: "Consulta de entrega",
    texto: "O valor e o prazo do frete são confirmados pela loja.",
    Icone: IconTruck,
  },
  {
    titulo: "Orçamento no WhatsApp",
    texto: "Envie sua lista pronta e receba o retorno da unidade.",
    Icone: IconWhatsApp,
  },
];

export default function UnidadesPage() {
  const base = getSiteUrl().replace(/\/$/, "");

  const jsonLd = unidades.map((unidade) => ({
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    "@id": `${base}/unidades#${unidade.id}`,
    name: `${site.nome} — ${unidade.nome}`,
    url: `${base}/unidades#${unidade.id}`,
    telephone: unidade.telefone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: unidade.endereco,
      addressLocality: unidade.cidade,
      addressRegion: unidade.uf,
      postalCode: unidade.cep,
      addressCountry: "BR",
    },
    areaServed: {
      "@type": "City",
      name: `${unidade.cidade} e região`,
    },
    sameAs: [site.instagram, site.facebook],
    ...(unidade.principal
      ? {
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
              ],
              opens: "08:00",
              closes: "18:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Saturday",
              opens: "08:00",
              closes: "17:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Sunday",
              opens: "08:00",
              closes: "12:00",
            },
          ],
        }
      : {}),
  }));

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
            <span className="text-brand-100">Unidades</span>
          </nav>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Lojas para atender sua obra
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-100/80 sm:text-base">
            Três unidades para atender obras e reformas em {site.cidade} e
            região. Escolha a mais próxima e envie sua lista pelo WhatsApp.
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-12">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {unidades.map((unidade) => (
              <UnitCard key={unidade.id} unidade={unidade} id={unidade.id} />
            ))}
          </div>
          <p className="mt-5 rounded-xl border border-sand-200 bg-white p-4 text-xs leading-relaxed text-stone-500">
            Confirme horário e disponibilidade pelo WhatsApp antes de visitar. O
            atendimento pode variar conforme o movimento da unidade.
          </p>
        </Container>
      </section>

      <section className="border-y border-sand-200 bg-white py-12">
        <Container>
          <SectionTitle
            eyebrow="Atendimento"
            title="O que você resolve na loja"
            description="Do orçamento à retirada, o atendimento é feito pela equipe da unidade escolhida."
          />
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {servicos.map((servico) => (
              <div
                key={servico.titulo}
                className="rounded-2xl border border-sand-200 bg-sand-50 p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                  <servico.Icone className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-black text-brand-950">
                  {servico.titulo}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-500">
                  {servico.texto}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionTitle
              eyebrow="Antes de visitar"
              title="Confirme a disponibilidade"
              description="O catálogo do site é uma amostra. Para itens específicos, grandes volumes ou entrega, fale com a unidade escolhida."
            />
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${site.whatsappCentral}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-3 text-sm font-black text-white transition hover:bg-brand-800"
              >
                <IconWhatsApp className="h-4 w-4" />
                Falar no WhatsApp
              </a>
              <Link
                href="/catalogo"
                className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-3 text-sm font-bold text-brand-800 transition hover:border-brand-300 hover:bg-brand-50"
              >
                Ver catálogo
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-sand-200 bg-white p-5 text-sm leading-relaxed text-stone-600">
            <h3 className="text-sm font-black text-brand-950">
              Dados da empresa
            </h3>
            <p className="mt-2">
              <span className="font-bold">Razão social:</span>{" "}
              {site.razaoSocial}
            </p>
            <p className="mt-1">
              <span className="font-bold">CNPJ:</span> {site.cnpj}
            </p>
            <p className="mt-1">
              <span className="font-bold">E-mail:</span>{" "}
              <a
                href={`mailto:${site.email}`}
                className="break-all text-brand-700 hover:underline"
              >
                {site.email}
              </a>
            </p>
            <p className="mt-1">
              <span className="font-bold">Cidade:</span> {site.cidade}/{site.uf}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
