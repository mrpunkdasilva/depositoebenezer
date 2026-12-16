import type { Metadata } from "next";
import Link from "next/link";
import { Container, SectionTitle } from "@/components/ui";
import { Calculator } from "@/components/calculator";

export const metadata: Metadata = {
  title: "Calculadora de materiais por m²",
  description:
    "Estime tijolo, bloco, cimento, areia e argamassa para sua parede. Informe a área, a margem de perda e adicione a lista ao orçamento.",
  alternates: { canonical: "/calculadora" },
};

const faq = [
  {
    pergunta: "Como a calculadora estima a quantidade de tijolos?",
    resposta:
      "Usamos uma referência de 17 tijolos baianos de 9 furos por metro quadrado de alvenaria de vedação. Blocos de concreto usam 12,5 unidades por m². A margem de perda é aplicada sobre o resultado.",
  },
  {
    pergunta: "A estimativa substitui o cálculo do pedreiro?",
    resposta:
      "Não. A ferramenta serve para você ter uma ideia inicial de compra. O pedreiro deve considerar o tipo de parede, a espessura da argamassa, vãos, recortes e a técnica da equipe.",
  },
  {
    pergunta: "Posso adicionar a lista direto no orçamento?",
    resposta:
      "Sim. Depois de calcular, clique em “Adicionar à lista”. Os materiais entram no seu orçamento e você pode ajustar as quantidades antes de enviar para a loja pelo WhatsApp.",
  },
];

export default function CalculadoraPage() {
  return (
    <>
      <section className="border-b border-brand-900 bg-brand-950 py-10 text-white sm:py-12">
        <Container>
          <nav className="text-xs font-semibold text-brand-300">
            <Link href="/" className="hover:text-white">
              Início
            </Link>
            <span className="px-1.5">/</span>
            <span className="text-brand-100">Calculadora</span>
          </nav>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Calculadora de materiais
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-100/80 sm:text-base">
            Informe a área da parede e estime os principais materiais com margem
            de perda. Depois, adicione tudo à sua lista de orçamento.
          </p>
        </Container>
      </section>

      <section className="py-8 sm:py-10">
        <Container>
          <Calculator />
        </Container>
      </section>

      <section className="border-y border-sand-200 bg-white py-12">
        <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionTitle
            eyebrow="Como funciona"
            title="Uma base para começar a compra"
            description="A calculadora usa coeficientes médios de mercado para alvenaria de vedação e assentamento. O resultado é uma referência, não uma medição exata."
          />
          <div className="space-y-3">
            {faq.map((item) => (
              <details
                key={item.pergunta}
                className="group rounded-xl border border-sand-200 bg-sand-50 p-4"
              >
                <summary className="cursor-pointer list-none text-sm font-black text-brand-950">
                  {item.pergunta}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {item.resposta}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
