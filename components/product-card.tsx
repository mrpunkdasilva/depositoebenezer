"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { useStore } from "@/context/store-context";
import { ICONES_CATEGORIA } from "./category-icon";
import { getCategoria } from "@/lib/data";
import { formatPreco } from "@/lib/format";
import type { Produto } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductCard({ produto }: { produto: Produto }) {
  const { addItem } = useStore();
  const categoria = getCategoria(produto.categoria);
  const IconeCategoria = ICONES_CATEGORIA[produto.categoria];
  const [adicionado, setAdicionado] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function adicionar() {
    addItem(produto.id);
    setAdicionado(true);

    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdicionado(false), 1200);
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-sm transition-all duration-300 ease-out animate-in fade-in-0 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-950/10 focus-within:border-brand-300 focus-within:shadow-lg">
      <Link
        href={`/produto/${produto.id}`}
        className="block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
        aria-label={`Ver detalhes de ${produto.nome}`}
      >
        <div
          className="relative flex aspect-[4/3] items-center justify-center overflow-hidden"
          style={{
            background: `linear-gradient(145deg, ${categoria.corClara} 0%, #ffffff 52%, ${categoria.corClara} 100%)`,
          }}
        >
          <span
            className="absolute inset-0 opacity-25 transition-transform duration-700 ease-out group-hover:scale-110"
            style={{
              backgroundImage: `radial-gradient(${categoria.cor} 0.8px, transparent 0.8px)`,
              backgroundSize: "16px 16px",
            }}
            aria-hidden
          />
          <span
            className="absolute -left-8 -top-8 h-28 w-28 rounded-full opacity-70 blur-2xl transition-transform duration-700 group-hover:scale-125"
            style={{ backgroundColor: categoria.corClara }}
            aria-hidden
          />
          <span
            className="absolute -bottom-10 -right-8 h-32 w-32 rounded-full opacity-70 blur-2xl transition-transform duration-700 group-hover:scale-125"
            style={{ backgroundColor: categoria.corClara }}
            aria-hidden
          />

          <span
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl border bg-white/85 shadow-sm backdrop-blur-sm transition-all duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-md sm:h-24 sm:w-24"
            style={{ color: categoria.cor, borderColor: `${categoria.cor}40` }}
            aria-hidden
          >
            <IconeCategoria
              className="h-9 w-9 sm:h-11 sm:w-11"
              strokeWidth={1.5}
            />
          </span>

          <span
            className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide shadow-sm backdrop-blur"
            style={{ color: categoria.cor }}
          >
            {categoria.nome}
          </span>

          {produto.destaque ? (
            <span className="absolute right-3 top-3 rounded-full bg-accent-400 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-brand-950 shadow-sm">
              Destaque
            </span>
          ) : null}

          <span className="absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1 rounded-full bg-brand-950/90 px-3 py-1.5 text-[11px] font-bold text-white opacity-0 shadow-sm backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Ver detalhes
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Link
          href={`/produto/${produto.id}`}
          className="focus-visible:outline-none"
        >
          <h3 className="line-clamp-2 text-lg font-black leading-tight tracking-tight text-brand-950 transition-colors group-hover:text-brand-700 sm:text-xl">
            {produto.nome}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-500">
          {produto.descricao}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
              {produto.preco === null ? "Preço" : "Referência"}
            </p>
            <p
              className={cn(
                "mt-0.5 font-black leading-none tracking-tight text-brand-800",
                produto.preco === null ? "text-base" : "text-lg",
              )}
            >
              {formatPreco(produto.preco)}
            </p>
            <p className="mt-1 text-[11px] font-medium text-stone-400">
              por {produto.unidade}
            </p>
          </div>

          <button
            type="button"
            onClick={adicionar}
            title={adicionado ? "Adicionado à lista" : "Adicionar à lista"}
            aria-label={
              adicionado
                ? `${produto.nome} adicionado à lista`
                : `Adicionar ${produto.nome} à lista`
            }
            className={cn(
              "inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full shadow-md transition-all duration-300 ease-out hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200",
              adicionado
                ? "bg-brand-700 text-white shadow-brand-900/25"
                : "bg-accent-400 text-brand-950 hover:bg-accent-300",
            )}
          >
            {adicionado ? (
              <Check
                key="check"
                className="h-5 w-5 animate-in zoom-in-50 duration-200"
              />
            ) : (
              <Plus key="plus" className="h-5 w-5" />
            )}
          </button>
          <span className="sr-only" aria-live="polite">
            {adicionado ? `${produto.nome} adicionado à lista` : ""}
          </span>
        </div>
      </div>
    </article>
  );
}
