import { type Collection, ObjectId } from "mongodb";
import { getDb } from "./mongodb";
import type { DadosCliente, QuoteItem, QuoteTotals } from "@/lib/types";

export interface SavedQuote {
  id: string;
  userId: string;
  unidadeId: string;
  unidadeNome: string;
  items: QuoteItem[];
  cliente: DadosCliente;
  totais: QuoteTotals;
  mensagem: string;
  channel: "whatsapp";
  createdAt: Date;
}

interface QuoteDoc {
  _id: ObjectId;
  userId: string;
  unidadeId: string;
  unidadeNome: string;
  items: QuoteItem[];
  cliente: DadosCliente;
  totais: QuoteTotals;
  mensagem: string;
  channel: "whatsapp";
  createdAt: Date;
}

async function collection(): Promise<Collection<QuoteDoc>> {
  const db = await getDb();
  const col = db.collection<QuoteDoc>("quotes");
  await col.createIndex({ userId: 1, createdAt: -1 });
  return col;
}

export async function saveQuote(input: Omit<SavedQuote, "id" | "createdAt">): Promise<string> {
  const col = await collection();
  const doc: Omit<QuoteDoc, "_id"> = {
    ...input,
    createdAt: new Date(),
  };
  const res = await col.insertOne(doc as QuoteDoc);
  return res.insertedId.toString();
}

export async function listQuotesByUser(userId: string, limit = 50): Promise<SavedQuote[]> {
  const col = await collection();
  const docs = await col.find({ userId }).sort({ createdAt: -1 }).limit(limit).toArray();
  return docs.map((d) => ({
    id: d._id.toString(),
    userId: d.userId,
    unidadeId: d.unidadeId,
    unidadeNome: d.unidadeNome,
    items: d.items ?? [],
    cliente: d.cliente,
    totais: d.totais,
    mensagem: d.mensagem,
    channel: d.channel,
    createdAt: d.createdAt,
  }));
}
