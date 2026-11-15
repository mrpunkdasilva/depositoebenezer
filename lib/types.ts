export type CategoriaId =
  | "basicos"
  | "eletrica"
  | "hidraulica"
  | "tintas"
  | "ferragens"
  | "madeira"
  | "telhas";

export interface Produto {
  id: string;
  nome: string;
  categoria: CategoriaId;
  unidade: string;
  preco: number | null;
  descricao: string;
  destaque?: boolean;
}

export interface Unidade {
  id: string;
  nome: string;
  endereco: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
  telefone: string;
  whatsapp: string;
  horario: string;
  status: "confirmado" | "confirmar";
  principal: boolean;
  mapaUrl: string;
  observacao?: string;
}

export interface QuoteItem {
  produtoId: string;
  quantidade: number;
}

export interface DadosCliente {
  nome: string;
  telefone: string;
  tipoEntrega: "entrega" | "retirada";
  endereco: string;
  prazo: string;
  pagamento: string;
  observacoes: string;
}

export interface QuoteTotals {
  subtotal: number;
  itens: number;
  temSobConsulta: boolean;
}
