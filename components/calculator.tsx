"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "@/context/store-context";
import { calcularMateriais } from "@/lib/calculator";
import { produtosPorId } from "@/lib/data";
import { formatBRL } from "@/lib/format";
import { IconArrowRight, IconCalculator, IconCheck, IconPlus } from "./icons";

const inputClass =
  "mt-1 w-full rounded-xl border border-sand-300 bg-white px-3 py-2.5 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

function numero(valor: string): number {
  return Number(valor.replace(",", "."));
}

function formatQuantidade(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    maximumFractionDigits: 2,
  });
}

export function Calculator() {
  const [area, setArea] = useState("20");
  const [perda, setPerda] = useState("10");
  const [adicionado, setAdicionado] = useState(false);
  const { addItems } = useStore();

  const areaNum = numero(area);
  const perdaNum = numero(perda);

  const resultados = useMemo(
    () =>
      calcularMateriais(
        Number.isFinite(areaNum) ? areaNum : 0,
        Number.isFinite(perdaNum) ? perdaNum : 0,
      ),
    [areaNum, perdaNum],
  );

  const custoEstimado = useMemo(
    () =>
      resultados.reduce((total, item) => {
        const produto = produtosPorId.get(item.produtoId);
        if (!produto || produto.preco === null) return total;
        return total + produto.preco * item.quantidade;
      }, 0),
    [resultados],
  );

  const valido = Number.isFinite(areaNum) && areaNum > 0;

  function adicionarTudo() {
    addItems(
      resultados.map((item) => ({
        produtoId: item.produtoId,
        quantidade: item.quantidade,
      })),
    );
    setAdicionado(true);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
      <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-brand-800">
            <IconCalculator className="h-4 w-4" />
          </span>
          <h2 className="text-sm font-black text-brand-950">Dados da parede</h2>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="area"
              className="text-xs font-black uppercase tracking-wide text-stone-500"
            >
              Área (m²)
            </label>
            <input
              id="area"
              value={area}
              onChange={(event) => {
                setArea(event.target.value);
                setAdicionado(false);
              }}
              inputMode="decimal"
              className={inputClass}
              placeholder="Ex.: 20"
            />
          </div>
          <div>
            <label
              htmlFor="perda"
              className="text-xs font-black uppercase tracking-wide text-stone-500"
            >
              Perda (%)
            </label>
            <input
              id="perda"
              value={perda}
              onChange={(event) => {
                setPerda(event.target.value);
                setAdicionado(false);
              }}
              inputMode="decimal"
              className={inputClass}
              placeholder="Ex.: 10"
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {[10, 20, 50, 100].map((valor) => (
            <button
              key={valor}
              type="button"
              onClick={() => {
                setArea(String(valor));
                setAdicionado(false);
              }}
              className="rounded-full bg-sand-100 px-3 py-1.5 text-xs font-bold text-stone-600 transition hover:bg-sand-200"
            >
              {valor} m²
            </button>
          ))}
        </div>

        <p className="mt-4 rounded-xl bg-sand-50 p-3 text-[11px] leading-relaxed text-stone-500">
          A estimativa considera alvenaria de vedação, assentamento e margem de
          perda. Não substitui o cálculo do pedreiro nem a conferência da loja.
        </p>
      </div>

      <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-black text-brand-950">
            Estimativa de materiais
          </h2>
          {valido ? (
            <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-800">
              {formatQuantidade(areaNum)} m²
            </span>
          ) : null}
        </div>

        {valido ? (
          <>
            <ul className="mt-4 divide-y divide-sand-100">
              {resultados.map((item) => (
                <li
                  key={item.produtoId}
                  className="flex items-start justify-between gap-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-brand-950">
                      {item.nome}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-stone-500">
                      {item.observacao}
                    </p>
                  </div>
                  <p className="shrink-0 text-right text-sm font-black text-brand-900">
                    {formatQuantidade(item.quantidade)}{" "}
                    <span className="text-xs font-semibold text-stone-500">
                      {item.unidade}
                    </span>
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-3 rounded-xl bg-sand-50 p-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-wide text-stone-400">
                  Custo estimado dos materiais
                </p>
                <p className="text-xl font-black text-brand-950">
                  {formatBRL(custoEstimado)}
                </p>
                <p className="text-[10px] text-stone-400">
                  Valores de referência, sujeitos a confirmação.
                </p>
              </div>
              <button
                type="button"
                onClick={adicionarTudo}
                className="inline-flex items-center gap-2 rounded-full bg-accent-400 px-4 py-2.5 text-xs font-black text-brand-950 transition hover:bg-accent-300"
              >
                <IconPlus className="h-4 w-4" />
                Adicionar à lista
              </button>
            </div>

            {adicionado ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs text-brand-900">
                <p className="flex items-center gap-1.5 font-bold">
                  <IconCheck className="h-4 w-4" />
                  Materiais adicionados à lista.
                </p>
                <Link
                  href="/orcamento"
                  className="inline-flex items-center gap-1 font-black underline underline-offset-4"
                >
                  Ver orçamento
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : null}
          </>
        ) : (
          <p className="mt-4 rounded-xl border border-dashed border-sand-300 bg-sand-50 p-6 text-center text-sm text-stone-500">
            Informe a área em m² para ver a estimativa.
          </p>
        )}
      </div>
    </div>
  );
}
