"use server";

import { getCurrentUser } from "@/lib/auth";
import { saveQuote } from "@/lib/db/quotes";
import type { DadosCliente, QuoteItem, QuoteTotals } from "@/lib/types";

export interface RegisterQuoteInput {
  unidadeId: string;
  unidadeNome: string;
  items: QuoteItem[];
  cliente: DadosCliente;
  totais: QuoteTotals;
  mensagem: string;
}

export async function registerQuoteAction(input: RegisterQuoteInput): Promise<{ ok: boolean; id?: string; error?: string }> {
  const user = await getCurrentUser();
  if (!user) {
    return { ok: false, error: "Faça login para salvar seus orçamentos." };
  }

  if (!input.items || input.items.length === 0) {
    return { ok: false, error: "Lista vazia." };
  }

  try {
    const id = await saveQuote({
      userId: user.id,
      unidadeId: input.unidadeId,
      unidadeNome: input.unidadeNome,
      items: input.items,
      cliente: input.cliente,
      totais: input.totais,
      mensagem: input.mensagem,
      channel: "whatsapp",
    });
    return { ok: true, id };
  } catch {
    return { ok: false, error: "Não foi possível salvar o orçamento agora." };
  }
}
