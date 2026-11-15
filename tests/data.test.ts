import { describe, expect, it } from "vitest";
import {
  CATEGORIAS,
  produtos,
  unidadePrincipal,
  unidades,
  unidadesPorId,
} from "../lib/data";

describe("dados do catálogo", () => {
  it("não repete IDs de produtos", () => {
    const ids = produtos.map((produto) => produto.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("usa apenas categorias conhecidas", () => {
    const categorias = new Set(CATEGORIAS.map((categoria) => categoria.id));

    for (const produto of produtos) {
      expect(categorias.has(produto.categoria)).toBe(true);
    }
  });

  it("tem preço válido ou nulo em todos os produtos", () => {
    for (const produto of produtos) {
      if (produto.preco !== null) {
        expect(produto.preco).toBeGreaterThan(0);
      }
    }
  });
});

describe("dados das unidades", () => {
  it("tem exatamente uma unidade principal", () => {
    expect(unidades.filter((unidade) => unidade.principal)).toHaveLength(1);
    expect(unidadePrincipal.principal).toBe(true);
  });

  it("mantém IDs únicos e acessíveis pelo mapa", () => {
    for (const unidade of unidades) {
      expect(unidadesPorId.get(unidade.id)).toBe(unidade);
    }
  });

  it("tem WhatsApp apenas com dígitos", () => {
    for (const unidade of unidades) {
      expect(unidade.whatsapp).toMatch(/^\d{12,13}$/);
    }
  });

  it("tem URL de mapa do Google", () => {
    for (const unidade of unidades) {
      expect(unidade.mapaUrl).toContain("google.com/maps");
    }
  });
});
