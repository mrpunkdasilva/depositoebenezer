"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  produtos,
  produtosPorId,
  unidadePrincipal,
  unidades,
  unidadesPorId,
} from "@/lib/data";
import { calcularTotais } from "@/lib/quote";
import type { QuoteItem } from "@/lib/types";

const QUOTE_KEY = "ebenezer:orcamento:v1";
const UNIT_KEY = "ebenezer:unidade:v1";
const VAZIO: QuoteItem[] = [];

interface SnapshotLoja {
  items: QuoteItem[];
  unidadeId: string;
  hydrated: boolean;
}

const SNAPSHOT_SERVIDOR: SnapshotLoja = {
  items: VAZIO,
  unidadeId: unidadePrincipal.id,
  hydrated: false,
};

let snapshot: SnapshotLoja = SNAPSHOT_SERVIDOR;
let hidratado = false;
const ouvintes = new Set<() => void>();

function notificar() {
  for (const ouvinte of ouvintes) ouvinte();
}

function persistir() {
  try {
    window.localStorage.setItem(QUOTE_KEY, JSON.stringify(snapshot.items));
    window.localStorage.setItem(UNIT_KEY, snapshot.unidadeId);
  } catch {
    // storage indisponível (modo privado): segue sem persistir
  }
}

function aplicar(parcial: Partial<SnapshotLoja>) {
  snapshot = { ...snapshot, ...parcial, hydrated: true };
  persistir();
  notificar();
}

function normalizarItens(valor: unknown): QuoteItem[] {
  if (!Array.isArray(valor)) return [];

  return valor.flatMap((item) => {
    if (
      typeof item !== "object" ||
      item === null ||
      typeof (item as QuoteItem).produtoId !== "string" ||
      typeof (item as QuoteItem).quantidade !== "number"
    ) {
      return [];
    }

    const produtoId = (item as QuoteItem).produtoId;
    if (!produtosPorId.has(produtoId)) return [];

    return [
      {
        produtoId,
        quantidade: normalizarQuantidade((item as QuoteItem).quantidade),
      },
    ];
  });
}

function normalizarQuantidade(quantidade: number): number {
  return Math.min(9999, Math.max(0.01, Math.round(quantidade * 100) / 100));
}

function hidratar() {
  if (hidratado || typeof window === "undefined") return;
  hidratado = true;

  let items = VAZIO;
  let unidadeId = unidadePrincipal.id;

  try {
    const quote = window.localStorage.getItem(QUOTE_KEY);
    if (quote) items = normalizarItens(JSON.parse(quote));

    const unidadeSalva = window.localStorage.getItem(UNIT_KEY);
    if (unidadeSalva && unidadesPorId.has(unidadeSalva)) {
      unidadeId = unidadeSalva;
    }
  } catch {
    // conteúdo inválido: segue com os padrões
  }

  snapshot = { items, unidadeId, hydrated: true };
  notificar();
}

function assinar(ouvinte: () => void): () => void {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}

function getSnapshot(): SnapshotLoja {
  return snapshot;
}

function getServerSnapshot(): SnapshotLoja {
  return SNAPSHOT_SERVIDOR;
}

interface StoreContextValue {
  items: QuoteItem[];
  unidadeId: string;
  unidade: (typeof unidades)[number];
  setUnidadeId: (id: string) => void;
  addItem: (produtoId: string, quantidade?: number) => void;
  addItems: (novos: QuoteItem[]) => void;
  setQuantidade: (produtoId: string, quantidade: number) => void;
  removeItem: (produtoId: string) => void;
  clear: () => void;
  totais: ReturnType<typeof calcularTotais>;
  itemCount: number;
  hydrated: boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const { items, unidadeId, hydrated } = useSyncExternalStore(
    assinar,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    hidratar();
  }, []);

  const addItem = useCallback((produtoId: string, quantidade = 1) => {
    hidratar();
    if (!produtosPorId.has(produtoId)) return;

    const atual = snapshot.items;
    const existente = atual.find((item) => item.produtoId === produtoId);

    if (existente) {
      aplicar({
        items: atual.map((item) =>
          item.produtoId === produtoId
            ? {
                ...item,
                quantidade: normalizarQuantidade(
                  item.quantidade + normalizarQuantidade(quantidade),
                ),
              }
            : item,
        ),
      });
      return;
    }

    aplicar({
      items: [
        ...atual,
        { produtoId, quantidade: normalizarQuantidade(quantidade) },
      ],
    });
  }, []);

  const addItems = useCallback((novos: QuoteItem[]) => {
    hidratar();
    let items = snapshot.items;

    for (const novo of novos) {
      if (!produtosPorId.has(novo.produtoId)) continue;

      const existente = items.find((item) => item.produtoId === novo.produtoId);
      if (existente) {
        items = items.map((item) =>
          item.produtoId === novo.produtoId
            ? {
                ...item,
                quantidade: normalizarQuantidade(
                  item.quantidade + normalizarQuantidade(novo.quantidade),
                ),
              }
            : item,
        );
      } else {
        items = [
          ...items,
          {
            produtoId: novo.produtoId,
            quantidade: normalizarQuantidade(novo.quantidade),
          },
        ];
      }
    }

    aplicar({ items });
  }, []);

  const setQuantidade = useCallback((produtoId: string, quantidade: number) => {
    hidratar();
    aplicar({
      items: snapshot.items.map((item) =>
        item.produtoId === produtoId
          ? { ...item, quantidade: normalizarQuantidade(quantidade) }
          : item,
      ),
    });
  }, []);

  const removeItem = useCallback((produtoId: string) => {
    hidratar();
    aplicar({
      items: snapshot.items.filter((item) => item.produtoId !== produtoId),
    });
  }, []);

  const clear = useCallback(() => {
    hidratar();
    aplicar({ items: VAZIO });
  }, []);

  const setUnidadeId = useCallback((id: string) => {
    hidratar();
    if (unidadesPorId.has(id)) aplicar({ unidadeId: id });
  }, []);

  const unidade = unidadesPorId.get(unidadeId) ?? unidadePrincipal;
  const totais = useMemo(() => calcularTotais(items, produtos), [items]);
  const itemCount = items.length;

  const valor = useMemo<StoreContextValue>(
    () => ({
      items,
      unidadeId,
      unidade,
      setUnidadeId,
      addItem,
      addItems,
      setQuantidade,
      removeItem,
      clear,
      totais,
      itemCount,
      hydrated,
    }),
    [
      items,
      unidadeId,
      unidade,
      setUnidadeId,
      addItem,
      addItems,
      setQuantidade,
      removeItem,
      clear,
      totais,
      itemCount,
      hydrated,
    ],
  );

  return (
    <StoreContext.Provider value={valor}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const contexto = useContext(StoreContext);
  if (!contexto) {
    throw new Error("useStore precisa estar dentro de StoreProvider");
  }
  return contexto;
}
