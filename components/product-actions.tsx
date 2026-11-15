"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { useStore } from "@/context/store-context";
import type { Produto } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { IconArrowRight, IconMinus, IconPlus } from "./icons";

export function ProductActions({ produto }: { produto: Produto }) {
  const [quantidade, setQuantidade] = useState(1);
  const [isPending, startTransition] = useTransition();
  const { addItem } = useStore();
  const router = useRouter();

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center rounded-full border border-sand-300 bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setQuantidade((valor) => Math.max(1, valor - 1))}
            className="flex h-10 w-10 items-center justify-center rounded-l-full text-stone-600 transition hover:bg-sand-50 hover:text-brand-800"
            aria-label="Diminuir quantidade"
          >
            <IconMinus className="h-4 w-4" />
          </button>
          <input
            type="number"
            min={1}
            max={9999}
            value={quantidade}
            onChange={(event) => {
              const valor = Number(event.target.value);
              setQuantidade(
                Number.isFinite(valor) ? Math.min(9999, Math.max(1, valor)) : 1,
              );
            }}
            className="h-10 w-14 border-x border-sand-200 bg-transparent text-center text-sm font-black text-brand-950 outline-none"
            aria-label="Quantidade"
          />
          <button
            type="button"
            onClick={() =>
              setQuantidade((valor) => Math.min(9999, Math.floor(valor) + 1))
            }
            className="flex h-10 w-10 items-center justify-center rounded-r-full text-stone-600 transition hover:bg-sand-50 hover:text-brand-800"
            aria-label="Aumentar quantidade"
          >
            <IconPlus className="h-4 w-4" />
          </button>
        </div>
        <span className="text-xs font-semibold text-stone-500">
          {produto.unidade}
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Button
          type="button"
          size="lg"
          disabled={isPending}
          aria-busy={isPending}
          onClick={() => {
            addItem(produto.id, quantidade);
            startTransition(() => router.push("/orcamento"));
          }}
          className="h-11 rounded-full px-5 text-sm font-black"
        >
          {isPending ? "Abrindo orçamento..." : "Adicionar à lista"}
          {isPending ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <IconArrowRight className="h-4 w-4" />
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => addItem(produto.id, quantidade)}
          className="h-11 rounded-full px-5 text-sm font-bold"
        >
          Adicionar e continuar
        </Button>
      </div>
    </div>
  );
}
