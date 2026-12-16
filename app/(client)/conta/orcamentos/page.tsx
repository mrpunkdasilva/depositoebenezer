import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { listQuotesByUser } from "@/lib/db/quotes";
import { formatBRL } from "@/lib/format";

export const metadata: Metadata = { title: "Meus orçamentos" };

export default async function OrcamentosClientePage() {
  const user = await requireRole(["client"], "/conta/orcamentos");

  let quotes: Awaited<ReturnType<typeof listQuotesByUser>> = [];
  let erro = false;
  try {
    quotes = await listQuotesByUser(user.id);
  } catch {
    erro = true;
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-brand-950">Meus orçamentos</h1>
        <p className="mt-1 text-sm text-stone-600">Orçamentos que você salvou na sua conta ao enviar pelo WhatsApp.</p>
      </header>

      {erro ? (
        <div className="rounded-2xl border border-sand-200 bg-white p-6 text-sm text-stone-600">
          Não foi possível carregar seus orçamentos agora.
        </div>
      ) : quotes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-sand-300 bg-white p-8 text-center">
          <p className="font-black text-brand-950">Nenhum orçamento salvo ainda</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">
            Monte sua lista e, ao enviar pelo WhatsApp, marque a opção de salvar na conta para registrar aqui. Você também pode usar o app sem login.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/catalogo" className="rounded-full bg-brand-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700">Montar orçamento</Link>
            <Link href="/orcamento" className="rounded-full border border-sand-300 px-5 py-2.5 text-sm font-bold text-brand-900 hover:bg-sand-50">Ver minha lista</Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {quotes.map((q) => (
            <article key={q.id} className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase tracking-wide text-brand-700">{q.unidadeNome}</p>
                  <p className="mt-1 text-sm font-bold text-brand-950">
                    {new Date(q.createdAt).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">{q.items.length} item(ns) · {q.cliente?.tipoEntrega === "entrega" ? "Entrega" : "Retirada"}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black uppercase tracking-wide text-stone-500">Total estimado</p>
                  <p className="text-lg font-black text-brand-950">{formatBRL(q.totais?.subtotal ?? 0)}{q.totais?.temSobConsulta ? " +" : ""}</p>
                </div>
              </div>
              <details className="mt-3">
                <summary className="cursor-pointer text-xs font-bold text-brand-700">Ver detalhes</summary>
                <pre className="mt-2 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl bg-sand-50 p-3 text-[11px] leading-relaxed text-stone-600">{q.mensagem}</pre>
              </details>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
