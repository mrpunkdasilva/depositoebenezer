"use client";

import { useMemo, useState } from "react";
import { CATEGORIAS, getCategoria } from "@/lib/data";
import type { CategoriaId, Produto } from "@/lib/types";
import { site } from "@/lib/site";
import { ProductCard } from "./product-card";
import { IconSearch, IconWhatsApp } from "./icons";

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function CatalogBrowser({ produtos }: { produtos: Produto[] }) {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState<"todas" | CategoriaId>("todas");

  const filtrados = useMemo(() => {
    const termo = normalizar(busca.trim());

    return produtos
      .filter((produto) => {
        if (categoria !== "todas" && produto.categoria !== categoria) {
          return false;
        }
        if (!termo) return true;

        const categoriaNome = getCategoria(produto.categoria).nome;
        const alvo = normalizar(
          `${produto.nome} ${produto.descricao} ${categoriaNome} ${produto.unidade}`,
        );
        return alvo.includes(termo);
      })
      .sort(
        (a, b) => Number(Boolean(b.destaque)) - Number(Boolean(a.destaque)),
      );
  }, [busca, categoria, produtos]);

  const filtroAtivo = busca.trim().length > 0 || categoria !== "todas";

  return (
    <div>
      <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="relative">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={busca}
            onChange={(event) => setBusca(event.target.value)}
            placeholder="O que você precisa? Ex.: cimento, areia, fio 2,5 mm"
            className="w-full rounded-xl border border-sand-300 bg-sand-50 py-3 pl-10 pr-4 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-200"
          />
        </div>

        <div className="no-scrollbar -mx-1 mt-4 flex gap-2 overflow-x-auto overscroll-x-contain px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          <button
            type="button"
            onClick={() => setCategoria("todas")}
            className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition ${
              categoria === "todas"
                ? "bg-brand-800 text-white"
                : "bg-sand-100 text-stone-600 hover:bg-sand-200"
            }`}
          >
            Todos
          </button>
          {CATEGORIAS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategoria(item.id)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                categoria === item.id
                  ? "bg-brand-800 text-white"
                  : "bg-sand-100 text-stone-600 hover:bg-sand-200"
              }`}
            >
              {item.nome}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-stone-500" aria-live="polite">
          {filtrados.length}{" "}
          {filtrados.length === 1
            ? "material encontrado"
            : "materiais encontrados"}
        </p>
        {filtroAtivo ? (
          <button
            type="button"
            onClick={() => {
              setBusca("");
              setCategoria("todas");
            }}
            className="text-xs font-bold text-brand-700 underline-offset-4 hover:underline"
          >
            Limpar filtros
          </button>
        ) : null}
      </div>

      {filtrados.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-4">
          {filtrados.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-sand-300 bg-white p-6 text-center sm:p-10">
          <p className="text-lg font-black text-brand-950">
            Não achamos esse material
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-500">
            Tente outro nome ou fale com a loja. A equipe confirma
            disponibilidade e condição de entrega.
          </p>
          <a
            href={`https://wa.me/${site.whatsappCentral}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent-400 px-4 py-2.5 text-xs font-black text-brand-950 transition hover:bg-accent-300"
          >
            <IconWhatsApp className="h-4 w-4" />
            Falar com a loja
          </a>
        </div>
      )}
    </div>
  );
}
