"use client";

import Link from "next/link";
import { useStore } from "@/context/store-context";
import { produtosPorId } from "@/lib/data";
import { formatBRL, formatPreco } from "@/lib/format";
import { UnitSelector } from "./unit-selector";
import { QuoteViewSkeleton } from "./skeletons";
import { IconArrowRight, IconMinus, IconPlus, IconTrash } from "./icons";

export function QuoteView() {
  const { items, setQuantidade, removeItem, clear, totais, unidade, hydrated } =
    useStore();

  if (!hydrated) {
    return <QuoteViewSkeleton />;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-sand-300 bg-white p-10 text-center">
        <p className="text-xl font-black text-brand-950">
          Sua lista está vazia
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-500">
          Escolha os materiais no catálogo e ajuste as quantidades. Depois é só
          enviar a lista para a loja pelo WhatsApp.
        </p>
        <Link
          href="/catalogo"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent-400 px-5 py-3 text-sm font-black text-brand-950 transition hover:bg-accent-300"
        >
          Ver catálogo
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
      <div className="min-w-0 overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-sand-200 px-5 py-4">
          <h2 className="text-sm font-black text-brand-950">
            {items.length} {items.length === 1 ? "item" : "itens"}
          </h2>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Deseja limpar todo o orçamento?")) clear();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-red-700"
          >
            <IconTrash className="h-3.5 w-3.5" />
            Limpar
          </button>
        </div>

        <ul className="divide-y divide-sand-100">
          {items.map((item) => {
            const produto = produtosPorId.get(item.produtoId);
            if (!produto) return null;
            const totalLinha =
              produto.preco === null ? null : produto.preco * item.quantidade;

            return (
              <li
                key={item.produtoId}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/produto/${produto.id}`}
                  className="flex min-w-0 flex-1 items-center gap-3"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-sm font-black text-brand-700">
                    {produto.nome.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-black text-brand-950 hover:text-brand-700">
                      {produto.nome}
                    </span>
                    <span className="block text-xs text-stone-500">
                      {formatPreco(produto.preco)} / {produto.unidade}
                    </span>
                  </span>
                </Link>

                <div className="flex items-center justify-between gap-2 sm:justify-end sm:gap-3">
                  <div className="inline-flex items-center rounded-full border border-sand-300 bg-white">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantidade(
                          item.produtoId,
                          Math.max(1, item.quantidade - 1),
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center text-stone-500 hover:text-brand-800"
                      aria-label={`Diminuir ${produto.nome}`}
                    >
                      <IconMinus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-9 text-center text-xs font-black text-brand-950">
                      {item.quantidade}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantidade(item.produtoId, item.quantidade + 1)
                      }
                      className="flex h-8 w-8 items-center justify-center text-stone-500 hover:text-brand-800"
                      aria-label={`Aumentar ${produto.nome}`}
                    >
                      <IconPlus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="w-20 text-right sm:w-24">
                    <p className="text-sm font-black text-brand-900">
                      {totalLinha === null
                        ? "Sob consulta"
                        : formatBRL(totalLinha)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.produtoId)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-stone-400 hover:bg-red-50 hover:text-red-700"
                    aria-label={`Remover ${produto.nome}`}
                  >
                    <IconTrash className="h-4 w-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-sand-200 px-5 py-4">
          <Link
            href="/catalogo"
            className="text-xs font-bold text-brand-700 hover:text-brand-900"
          >
            + Continuar adicionando materiais
          </Link>
        </div>
      </div>

      <aside className="min-w-0 rounded-2xl border border-sand-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-brand-700">
          Resumo da lista
        </p>

        <div className="mt-3">
          <UnitSelector />
        </div>
        <div className="mt-3 rounded-xl bg-sand-50 p-3 text-xs text-stone-600">
          <p className="font-bold text-brand-950">{unidade.nome}</p>
          <p>{unidade.endereco}</p>
          <p>
            {unidade.status === "confirmar"
              ? "Consulte o horário pelo WhatsApp"
              : unidade.horario}
          </p>
        </div>

        <dl className="mt-4 space-y-2 border-t border-sand-200 pt-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-stone-500">Itens</dt>
            <dd className="font-bold text-brand-950">{items.length}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-stone-500">Subtotal estimado</dt>
            <dd className="font-black text-brand-950">
              {formatBRL(totais.subtotal)}
            </dd>
          </div>
          {totais.temSobConsulta ? (
            <p className="rounded-lg bg-accent-100 px-3 py-2 text-[11px] font-semibold leading-relaxed text-accent-700">
              Há itens sob consulta que serão confirmados pela loja.
            </p>
          ) : null}
        </dl>

        <Link
          href="/enviar"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-400 px-5 py-3 text-sm font-black text-brand-950 transition hover:bg-accent-300"
        >
          Continuar para envio
          <IconArrowRight className="h-4 w-4" />
        </Link>
        <p className="mt-2 text-center text-[10px] leading-relaxed text-stone-400">
          Frete, prazo e disponibilidade são confirmados pela loja no WhatsApp.
        </p>
      </aside>
    </div>
  );
}
