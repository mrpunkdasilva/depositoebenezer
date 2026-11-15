import { formatBRL, formatDataHora } from "./format";
import type {
  DadosCliente,
  Produto,
  QuoteItem,
  QuoteTotals,
  Unidade,
} from "./types";

export function calcularTotais(
  items: QuoteItem[],
  produtos: Produto[],
): QuoteTotals {
  const mapa = new Map(produtos.map((produto) => [produto.id, produto]));
  let subtotal = 0;
  let itens = 0;
  let temSobConsulta = false;

  for (const item of items) {
    const produto = mapa.get(item.produtoId);
    if (!produto) continue;

    itens += item.quantidade;

    if (produto.preco === null) {
      temSobConsulta = true;
    } else {
      subtotal += produto.preco * item.quantidade;
    }
  }

  return { subtotal, itens, temSobConsulta };
}

interface QuoteMessageInput {
  items: QuoteItem[];
  produtos: Produto[];
  unidade: Unidade;
  cliente: DadosCliente;
  now?: Date | null;
}

export function buildQuoteMessage({
  items,
  produtos,
  unidade,
  cliente,
  now = new Date(),
}: QuoteMessageInput): string {
  const mapa = new Map(produtos.map((produto) => [produto.id, produto]));
  const linhas: string[] = [];

  items.forEach((item, indice) => {
    const produto = mapa.get(item.produtoId);
    if (!produto) return;

    const preco =
      produto.preco === null ? "sob consulta" : formatBRL(produto.preco);
    const esquerda = `${indice + 1}. ${produto.nome}`;
    const direita = `${preco} x${item.quantidade}`;
    const pontos = ".".repeat(
      Math.max(3, 40 - esquerda.length - direita.length),
    );

    linhas.push(`${esquerda} ${pontos} ${direita}`);
  });

  const totais = calcularTotais(items, produtos);
  const total = `Total estimado: ${formatBRL(totais.subtotal)}${
    totais.temSobConsulta ? " + itens sob consulta" : ""
  }`;

  const endereco =
    cliente.tipoEntrega === "entrega" && cliente.endereco
      ? [`Endereço: ${cliente.endereco}`]
      : [];

  return [
    "Olá! Segue minha lista para orçamento:",
    "",
    "*ORÇAMENTO - DEPÓSITO EBENEZER*",
    `Loja: ${unidade.nome} (${unidade.endereco})`,
    ...(now ? [`Data: ${formatDataHora(now)}`] : []),
    "--------------------------------",
    ...linhas,
    "--------------------------------",
    total,
    `Entrega: ${
      cliente.tipoEntrega === "entrega"
        ? "Entrega no endereço"
        : "Retirada na loja"
    }`,
    ...endereco,
    ...(cliente.prazo ? [`Prazo desejado: ${cliente.prazo}`] : []),
    `Pagamento: ${cliente.pagamento || "A combinar"}`,
    `Nome: ${cliente.nome}`,
    `Fone: ${cliente.telefone}`,
    ...(cliente.observacoes ? [`Obs: ${cliente.observacoes}`] : []),
    "",
    "Pode confirmar preço, disponibilidade e entrega? Valores sujeitos a confirmação no WhatsApp.",
  ].join("\n");
}

export function buildWhatsAppUrl(telefone: string, mensagem: string): string {
  const digitos = telefone.replace(/\D/g, "");
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}
