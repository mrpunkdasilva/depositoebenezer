import { describe, expect, it } from "vitest";
import {
  buildQuoteMessage,
  buildWhatsAppUrl,
  calcularTotais,
} from "../lib/quote";
import { produtos, unidades } from "../lib/data";
import type { DadosCliente, QuoteItem } from "../lib/types";

const cliente: DadosCliente = {
  nome: "Maria Silva",
  telefone: "(11) 99999-0000",
  tipoEntrega: "entrega",
  endereco: "Rua das Flores, 10 - Centro",
  prazo: "Esta semana",
  pagamento: "Pix",
  observacoes: "Entregar pela manhã",
};

describe("calcularTotais", () => {
  it("soma preços e sinaliza itens sob consulta", () => {
    const items: QuoteItem[] = [
      { produtoId: "cimento-cp2-50kg", quantidade: 3 },
      { produtoId: "areia-media-m3", quantidade: 1.5 },
      { produtoId: "pedra-brita-m3", quantidade: 2 },
    ];

    const totais = calcularTotais(items, produtos);

    expect(totais.subtotal).toBeCloseTo(298.2, 2);
    expect(totais.itens).toBeCloseTo(6.5, 2);
    expect(totais.temSobConsulta).toBe(true);
  });

  it("ignora produtos que não existem no catálogo", () => {
    const totais = calcularTotais(
      [
        { produtoId: "nao-existe", quantidade: 10 },
        { produtoId: "cimento-cp2-50kg", quantidade: 1 },
      ],
      produtos,
    );

    expect(totais.itens).toBe(1);
    expect(totais.subtotal).toBeCloseTo(34.9, 2);
  });

  it("retorna zeros para lista vazia", () => {
    expect(calcularTotais([], produtos)).toEqual({
      subtotal: 0,
      itens: 0,
      temSobConsulta: false,
    });
  });
});

describe("buildQuoteMessage", () => {
  const unidade = unidades[0];
  const items: QuoteItem[] = [
    { produtoId: "cimento-cp2-50kg", quantidade: 3 },
    { produtoId: "pedra-brita-m3", quantidade: 1 },
  ];

  it("inclui loja, cliente, entrega e totais", () => {
    const mensagem = buildQuoteMessage({
      items,
      produtos,
      unidade,
      cliente,
      now: new Date("2026-11-09T12:00:00-03:00"),
    });

    expect(mensagem).toContain("ORÇAMENTO - DEPÓSITO EBENEZER");
    expect(mensagem).toContain(`Loja: ${unidade.nome}`);
    expect(mensagem).toContain("Cimento CP II 50 kg");
    expect(mensagem).toContain("Total estimado");
    expect(mensagem).toContain("+ itens sob consulta");
    expect(mensagem).toContain("Endereço: Rua das Flores, 10 - Centro");
    expect(mensagem).toContain("Pagamento: Pix");
    expect(mensagem).toContain("Nome: Maria Silva");
    expect(mensagem).toContain("sujeitos a confirmação");
  });

  it("não inclui endereço quando a opção é retirada", () => {
    const mensagem = buildQuoteMessage({
      items,
      produtos,
      unidade,
      cliente: {
        ...cliente,
        tipoEntrega: "retirada",
        endereco: "Rua das Flores, 10 - Centro",
      },
    });

    expect(mensagem).toContain("Retirada na loja");
    expect(mensagem).not.toContain("Endereço:");
  });
});

describe("buildWhatsAppUrl", () => {
  it("remove formatação e codifica a mensagem", () => {
    const url = buildWhatsAppUrl("+55 (11) 4608-9757", "Olá, tudo bem?");

    expect(url.startsWith("https://wa.me/551146089757?text=")).toBe(true);
    expect(url).toContain(encodeURIComponent("Olá, tudo bem?"));
  });
});
