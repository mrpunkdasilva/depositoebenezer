import { describe, expect, it } from "vitest";
import { calcularMateriais } from "../lib/calculator";
import { produtos } from "../lib/data";

function quantidade(
  resultados: ReturnType<typeof calcularMateriais>,
  produtoId: string,
): number {
  const item = resultados.find(
    (resultado) => resultado.produtoId === produtoId,
  );
  if (!item) throw new Error(`Produto ${produtoId} não encontrado`);
  return item.quantidade;
}

describe("calcularMateriais", () => {
  it("calcula sem margem de perda", () => {
    const resultados = calcularMateriais(10, 0);

    expect(quantidade(resultados, "tijolo-baiano-9-furos")).toBe(170);
    expect(quantidade(resultados, "bloco-concreto-14x19x39")).toBe(125);
    expect(quantidade(resultados, "cimento-cp2-50kg")).toBe(5);
    expect(quantidade(resultados, "areia-media-m3")).toBeCloseTo(0.5, 2);
    expect(quantidade(resultados, "argamassa-ac-iii-20kg")).toBe(3);
  });

  it("aplica a margem e arredonda materiais contáveis para cima", () => {
    const resultados = calcularMateriais(10, 10);

    expect(quantidade(resultados, "tijolo-baiano-9-furos")).toBe(187);
    expect(quantidade(resultados, "bloco-concreto-14x19x39")).toBe(138);
    expect(quantidade(resultados, "cimento-cp2-50kg")).toBe(6);
    expect(quantidade(resultados, "areia-media-m3")).toBeCloseTo(0.55, 2);
    expect(quantidade(resultados, "argamassa-ac-iii-20kg")).toBe(3);
  });

  it("trata perda negativa como zero", () => {
    const semPerda = calcularMateriais(10, 0);
    const perdaNegativa = calcularMateriais(10, -50);

    expect(perdaNegativa).toEqual(semPerda);
  });

  it("retorna lista vazia para área inválida", () => {
    expect(calcularMateriais(0)).toEqual([]);
    expect(calcularMateriais(-10)).toEqual([]);
    expect(calcularMateriais(Number.NaN)).toEqual([]);
  });

  it("usa somente produtos existentes no catálogo", () => {
    const ids = new Set(produtos.map((produto) => produto.id));

    for (const item of calcularMateriais(20, 10)) {
      expect(ids.has(item.produtoId)).toBe(true);
    }
  });
});
