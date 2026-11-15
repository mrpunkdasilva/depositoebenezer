import produtosJson from "@/data/produtos.json";
import unidadesJson from "@/data/unidades.json";
import type { CategoriaId, Produto, Unidade } from "./types";

export const produtos = produtosJson as Produto[];
export const unidades = unidadesJson as Unidade[];

export const unidadePrincipal =
  unidades.find((unidade) => unidade.principal) ?? unidades[0];

export const produtosPorId = new Map(
  produtos.map((produto) => [produto.id, produto]),
);

export const unidadesPorId = new Map(
  unidades.map((unidade) => [unidade.id, unidade]),
);

export function getProduto(id: string): Produto | undefined {
  return produtosPorId.get(id);
}

export function getUnidade(id: string): Unidade | undefined {
  return unidadesPorId.get(id);
}

export interface Categoria {
  id: CategoriaId;
  nome: string;
  descricao: string;
  cor: string;
  corClara: string;
}

export const CATEGORIAS: Categoria[] = [
  {
    id: "basicos",
    nome: "Básicos",
    descricao: "Cimento, areia, tijolo, bloco e argamassa.",
    cor: "#b45309",
    corClara: "#fef3c7",
  },
  {
    id: "eletrica",
    nome: "Elétrica",
    descricao: "Fios, cabos, disjuntores, tomadas e iluminação.",
    cor: "#0369a1",
    corClara: "#e0f2fe",
  },
  {
    id: "hidraulica",
    nome: "Hidráulica",
    descricao: "Tubos, conexões, registros e caixa d'água.",
    cor: "#0e7490",
    corClara: "#cffafe",
  },
  {
    id: "tintas",
    nome: "Tintas",
    descricao: "Tintas, massas, rolos e pincéis.",
    cor: "#be123c",
    corClara: "#ffe4e6",
  },
  {
    id: "ferragens",
    nome: "Ferragens",
    descricao: "Prego, parafuso, dobradiça, fechadura e cadeado.",
    cor: "#475569",
    corClara: "#e2e8f0",
  },
  {
    id: "madeira",
    nome: "Madeira",
    descricao: "Madeirite, caibro, ripa e portas.",
    cor: "#854d0e",
    corClara: "#fef9c3",
  },
  {
    id: "telhas",
    nome: "Telhas",
    descricao: "Telhas, cumeeiras e materiais para cobertura.",
    cor: "#c2410c",
    corClara: "#ffedd5",
  },
];

export const categoriasPorId = new Map(
  CATEGORIAS.map((categoria) => [categoria.id, categoria]),
);

export function getCategoria(id: CategoriaId): Categoria {
  return categoriasPorId.get(id) ?? CATEGORIAS[0];
}
