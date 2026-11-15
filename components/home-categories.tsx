"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { CATEGORIAS, getCategoria } from "@/lib/data";
import type { Produto } from "@/lib/types";
import { ICONES_CATEGORIA } from "./category-icon";
import { IconArrowRight, IconSearch } from "./icons";

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function HomeCategories({ produtos }: { produtos: Produto[] }) {
  const [busca, setBusca] = useState("");
  const termo = normalizar(busca.trim());
  const temBusca = termo.length > 0;

  const categorias = useMemo(() => {
    return CATEGORIAS.map((categoria) => ({
      ...categoria,
      total: produtos.filter((produto) => produto.categoria === categoria.id)
        .length,
    })).filter((categoria) => {
      if (!termo) return true;
      return normalizar(`${categoria.nome} ${categoria.descricao}`).includes(
        termo,
      );
    });
  }, [produtos, termo]);

  const sugestoes = useMemo(() => {
    if (termo.length < 2) return [];

    return produtos
      .filter((produto) => {
        const categoria = getCategoria(produto.categoria).nome;
        return normalizar(
          `${produto.nome} ${produto.descricao} ${categoria} ${produto.unidade}`,
        ).includes(termo);
      })
      .sort((a, b) => Number(Boolean(b.destaque)) - Number(Boolean(a.destaque)))
      .slice(0, 5);
  }, [produtos, termo]);

  const semResultados =
    temBusca && categorias.length === 0 && sugestoes.length === 0;

  return (
    <div>
      <div className="relative">
        <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input
          type="search"
          value={busca}
          onChange={(event) => setBusca(event.target.value)}
          placeholder="Buscar categoria ou material..."
          aria-label="Buscar categoria ou material"
          className="w-full rounded-xl border border-sand-300 bg-sand-50 py-3 pl-10 pr-11 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-200"
        />
        {temBusca ? (
          <button
            type="button"
            onClick={() => setBusca("")}
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-stone-400 transition hover:bg-sand-100 hover:text-brand-800"
            aria-label="Limpar busca"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {temBusca ? (
        <div className="mt-3 overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm">
          {sugestoes.length > 0 ? (
            <>
              <p className="px-4 pt-3 text-[10px] font-black uppercase tracking-[0.16em] text-stone-400">
                Materiais encontrados
              </p>
              <ul className="mt-1 divide-y divide-sand-100">
                {sugestoes.map((produto) => {
                  const categoria = getCategoria(produto.categoria);
                  return (
                    <li key={produto.id}>
                      <Link
                        href={`/produto/${produto.id}`}
                        className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-sand-50"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-bold text-brand-950">
                            {produto.nome}
                          </span>
                          <span className="block text-[11px] text-stone-500">
                            {categoria.nome} · {produto.unidade}
                          </span>
                        </span>
                        <IconArrowRight className="h-4 w-4 shrink-0 text-brand-700" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t border-sand-100 px-4 py-2.5">
                <Link
                  href="/catalogo"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:text-brand-900"
                >
                  Ver catálogo completo
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </>
          ) : null}

          {semResultados ? (
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm text-stone-500">
              <p>Nenhuma categoria ou material encontrado.</p>
              <button
                type="button"
                onClick={() => setBusca("")}
                className="text-xs font-bold text-brand-700 underline-offset-4 hover:underline"
              >
                Limpar busca
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {categorias.length > 0 ? (
        <div
          role="region"
          aria-label="Categorias de materiais"
          tabIndex={0}
          className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-px-4 px-4 pb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 sm:mx-0 sm:scroll-px-0 sm:px-0"
        >
          {categorias.map((categoria) => {
            const IconeCategoria = ICONES_CATEGORIA[categoria.id];
            return (
              <Link
                key={categoria.id}
                href="/catalogo"
                className="group flex h-full w-[15rem] shrink-0 snap-start items-start gap-3 rounded-2xl border border-sand-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md sm:w-[17rem] lg:w-[calc((100%-2.25rem)/4)]"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: categoria.corClara,
                    color: categoria.cor,
                  }}
                  aria-hidden
                >
                  <IconeCategoria className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <span className="min-w-0">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-black text-brand-950 group-hover:text-brand-700">
                      {categoria.nome}
                    </span>
                    <span className="text-[10px] font-bold text-stone-400">
                      {categoria.total}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-stone-500">
                    {categoria.descricao}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
