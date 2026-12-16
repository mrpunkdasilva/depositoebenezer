"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { LoaderCircle } from "lucide-react";
import { useStore } from "@/context/store-context";
import { produtos, produtosPorId } from "@/lib/data";
import { formatBRL } from "@/lib/format";
import { buildQuoteMessage, buildWhatsAppUrl } from "@/lib/quote";
import type { DadosCliente } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { registerQuoteAction } from "@/app/(public)/enviar/actions";
import { QuoteFormSkeleton } from "./skeletons";
import { IconArrowRight, IconCheck, IconWhatsApp } from "./icons";

const labelClass = "text-xs font-black uppercase tracking-wide text-stone-500";

const pagamentos = [
  "A combinar",
  "Pix",
  "Dinheiro",
  "Cartão de débito",
  "Cartão de crédito",
].map((pagamento) => ({ value: pagamento, label: pagamento }));

export function QuoteForm() {
  const { items, unidade, hydrated, totais } = useStore();
  const [loggedIn, setLoggedIn] = useState(false);
  const [salvarNaConta, setSalvarNaConta] = useState(true);
  const [registroStatus, setRegistroStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [cliente, setCliente] = useState<DadosCliente>({
    nome: "",
    telefone: "",
    tipoEntrega: "entrega",
    endereco: "",
    prazo: "",
    pagamento: "A combinar",
    observacoes: "",
  });
  const [erros, setErros] = useState<Record<string, string>>({});
  const [linkWhatsApp, setLinkWhatsApp] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    let ativo = true;
    fetch("/api/session", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (ativo) setLoggedIn(Boolean(data?.user));
      })
      .catch(() => {
        if (ativo) setLoggedIn(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  const mensagem = useMemo(
    () =>
      buildQuoteMessage({
        items,
        produtos,
        unidade,
        cliente,
        now: null,
      }),
    [items, unidade, cliente],
  );

  function atualizar<K extends keyof DadosCliente>(
    campo: K,
    valor: DadosCliente[K],
  ) {
    setCliente((atual) => ({ ...atual, [campo]: valor }));
    setErros((atual) => {
      if (!atual[campo]) return atual;
      const copia = { ...atual };
      delete copia[campo];
      return copia;
    });
  }

  function validar(): boolean {
    const novosErros: Record<string, string> = {};
    const telefone = cliente.telefone.replace(/\D/g, "");

    if (cliente.nome.trim().length < 2) {
      novosErros.nome = "Informe seu nome.";
    }
    if (telefone.length < 10) {
      novosErros.telefone = "Informe um telefone com DDD.";
    }
    if (
      cliente.tipoEntrega === "entrega" &&
      cliente.endereco.trim().length < 5
    ) {
      novosErros.endereco = "Informe o endereço para entrega.";
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validar()) return;

    const mensagemAtual = buildQuoteMessage({
      items,
      produtos,
      unidade,
      cliente,
    });
    const url = buildWhatsAppUrl(unidade.whatsapp, mensagemAtual);
    setLinkWhatsApp(url);
    setEnviando(true);
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => setEnviando(false), 1200);

    if (loggedIn && salvarNaConta) {
      setRegistroStatus("saving");
      try {
        const res = await registerQuoteAction({
          unidadeId: unidade.id,
          unidadeNome: unidade.nome,
          items,
          cliente,
          totais,
          mensagem: mensagemAtual,
        });
        setRegistroStatus(res.ok ? "saved" : "error");
      } catch {
        setRegistroStatus("error");
      }
    } else {
      setRegistroStatus("idle");
    }
  }

  if (!hydrated) {
    return <QuoteFormSkeleton />;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-sand-300 bg-white p-10 text-center">
        <p className="text-xl font-black text-brand-950">
          Sua lista está vazia
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-stone-500">
          Escolha os materiais no catálogo e volte para enviar o orçamento.
        </p>
        <Link
          href="/catalogo"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-5 rounded-full px-5",
          )}
        >
          Ver catálogo
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <form
        onSubmit={enviar}
        className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-black text-brand-950">Seus dados</h2>
        <p className="mt-1 text-sm text-stone-500">
          Só o essencial para a loja te responder. A mensagem abre no WhatsApp
          da unidade escolhida.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="nome" className={labelClass}>
              Nome
            </Label>
            <Input
              id="nome"
              value={cliente.nome}
              onChange={(event) => atualizar("nome", event.target.value)}
              className="mt-1 h-11 bg-white"
              placeholder="Seu nome"
              autoComplete="name"
              aria-invalid={Boolean(erros.nome)}
            />
            {erros.nome ? (
              <p className="mt-1 text-[11px] font-semibold text-red-600">
                {erros.nome}
              </p>
            ) : null}
          </div>

          <div>
            <Label htmlFor="telefone" className={labelClass}>
              WhatsApp / telefone
            </Label>
            <Input
              id="telefone"
              value={cliente.telefone}
              onChange={(event) => atualizar("telefone", event.target.value)}
              className="mt-1 h-11 bg-white"
              placeholder="(11) 90000-0000"
              inputMode="tel"
              autoComplete="tel"
              aria-invalid={Boolean(erros.telefone)}
            />
            {erros.telefone ? (
              <p className="mt-1 text-[11px] font-semibold text-red-600">
                {erros.telefone}
              </p>
            ) : null}
          </div>
        </div>

        <fieldset className="mt-5">
          <legend className={labelClass}>Como prefere receber?</legend>
          <RadioGroup
            value={cliente.tipoEntrega}
            onValueChange={(value) => {
              if (value === "entrega" || value === "retirada") {
                atualizar("tipoEntrega", value);
              }
            }}
            className="mt-2 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2"
          >
            {(
              [
                { valor: "entrega", titulo: "Entrega" },
                { valor: "retirada", titulo: "Retirar na loja" },
              ] as const
            ).map((opcao) => (
              <Label
                key={opcao.valor}
                className={cn(
                  "flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-sm font-bold transition",
                  cliente.tipoEntrega === opcao.valor
                    ? "border-brand-500 bg-brand-50 text-brand-900"
                    : "border-sand-300 bg-white text-stone-600 hover:border-brand-300",
                )}
              >
                <RadioGroupItem value={opcao.valor} />
                {opcao.titulo}
              </Label>
            ))}
          </RadioGroup>
        </fieldset>

        {cliente.tipoEntrega === "entrega" ? (
          <div className="mt-4">
            <Label htmlFor="endereco" className={labelClass}>
              Endereço de entrega
            </Label>
            <Input
              id="endereco"
              value={cliente.endereco}
              onChange={(event) => atualizar("endereco", event.target.value)}
              className="mt-1 h-11 bg-white"
              placeholder="Rua, número, bairro e referência"
              autoComplete="street-address"
              aria-invalid={Boolean(erros.endereco)}
            />
            {erros.endereco ? (
              <p className="mt-1 text-[11px] font-semibold text-red-600">
                {erros.endereco}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="prazo" className={labelClass}>
              Quando você precisa?
            </Label>
            <Input
              id="prazo"
              value={cliente.prazo}
              onChange={(event) => atualizar("prazo", event.target.value)}
              className="mt-1 h-11 bg-white"
              placeholder="Ex.: esta semana"
            />
          </div>
          <div>
            <Label htmlFor="pagamento" className={labelClass}>
              Pagamento
            </Label>
            <Select
              items={pagamentos}
              value={cliente.pagamento}
              onValueChange={(value) => {
                if (typeof value === "string") atualizar("pagamento", value);
              }}
            >
              <SelectTrigger
                id="pagamento"
                className="mt-1 h-11 w-full border-sand-300 bg-white"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pagamentos.map((pagamento) => (
                  <SelectItem key={pagamento.value} value={pagamento.value}>
                    {pagamento.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-4">
          <Label htmlFor="observacoes" className={labelClass}>
            Observações
          </Label>
          <Textarea
            id="observacoes"
            value={cliente.observacoes}
            onChange={(event) => atualizar("observacoes", event.target.value)}
            className="mt-1 min-h-24 bg-white"
            placeholder="Algum detalhe sobre o material, horário ou entrega?"
          />
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={enviando}
          aria-busy={enviando}
          className="mt-5 h-11 w-full rounded-full text-sm font-black"
        >
          {enviando ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <IconWhatsApp className="h-4 w-4" />
          )}
          {enviando ? "Abrindo WhatsApp..." : "Enviar lista pelo WhatsApp"}
        </Button>

        {linkWhatsApp ? (
          <div className="mt-3 rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs leading-relaxed text-brand-900">
            <p className="flex items-center gap-1.5 font-black">
              <IconCheck className="h-4 w-4" />
              Sua lista está pronta.
            </p>
            <p className="mt-1">Se o WhatsApp não abriu, use o link abaixo.</p>
            <a
              href={linkWhatsApp}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block font-bold underline underline-offset-4"
            >
              Abrir conversa da loja
            </a>
            {loggedIn && salvarNaConta ? (
              <p className="mt-2 font-semibold">
                {registroStatus === "saving" && "Salvando na sua conta..."}
                {registroStatus === "saved" && "Orçamento salvo na sua conta."}
                {registroStatus === "error" && "Não foi possível salvar na conta, mas o WhatsApp foi aberto."}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-4 rounded-xl border border-sand-200 bg-sand-50 p-3 text-xs leading-relaxed text-stone-600">
          {loggedIn ? (
            <label className="flex cursor-pointer items-start gap-2">
              <input
                type="checkbox"
                checked={salvarNaConta}
                onChange={(e) => setSalvarNaConta(e.target.checked)}
                className="mt-0.5"
              />
              <span>Salvar este orçamento na minha conta para consultar depois (não impede o envio pelo WhatsApp).</span>
            </label>
          ) : (
            <p>
              <Link href="/login?next=/enviar" className="font-bold text-brand-700 underline underline-offset-2">Entre na sua conta</Link>{" "}
              se quiser salvar seus orçamentos. Você pode enviar pelo WhatsApp normalmente sem login.
            </p>
          )}
        </div>

        <p className="mt-3 text-center text-[10px] leading-relaxed text-stone-400">
          O WhatsApp abrirá com a lista pronta. O orçamento é confirmado após o
          retorno da loja.
        </p>
      </form>

      <aside className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
        <h2 className="text-sm font-black uppercase tracking-[0.16em] text-brand-700">
          Resumo da lista
        </h2>
        <div className="mt-3 rounded-xl bg-sand-50 p-3 text-xs text-stone-600">
          <p className="font-black text-brand-950">{unidade.nome}</p>
          <p>{unidade.endereco}</p>
          <p>
            {unidade.status === "confirmar"
              ? "Consulte o horário pelo WhatsApp"
              : unidade.horario}
          </p>
        </div>

        <ul className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1 text-sm">
          {items.map((item) => {
            const produto = produtosPorId.get(item.produtoId);
            if (!produto) return null;
            return (
              <li
                key={item.produtoId}
                className="flex items-start justify-between gap-3 border-b border-sand-100 pb-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-brand-950">
                    {produto.nome}
                  </p>
                  <p className="text-[11px] text-stone-500">
                    {item.quantidade} × {produto.unidade}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-stone-600">
                  {produto.preco === null
                    ? "Sob consulta"
                    : formatBRL(produto.preco * item.quantidade)}
                </span>
              </li>
            );
          })}
        </ul>

        <dl className="mt-4 space-y-2 border-t border-sand-200 pt-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-stone-500">Itens</dt>
            <dd className="font-bold text-brand-950">{items.length}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-stone-500">Subtotal estimado</dt>
            <dd className="font-black text-brand-950">
              {formatBRL(
                items.reduce((total, item) => {
                  const produto = produtosPorId.get(item.produtoId);
                  if (!produto || produto.preco === null) return total;
                  return total + produto.preco * item.quantidade;
                }, 0),
              )}
            </dd>
          </div>
        </dl>

        <div className="mt-4 rounded-xl border border-sand-200 bg-sand-50 p-3">
          <p className="text-[11px] font-bold text-brand-950">Mensagem</p>
          <pre className="mt-1 max-h-40 overflow-y-auto whitespace-pre-wrap break-words text-[10px] leading-relaxed text-stone-500">
            {mensagem}
          </pre>
        </div>

        <p className="mt-3 text-[10px] leading-relaxed text-stone-400">
          Itens sem preço de referência aparecem como “sob consulta”. Frete e
          prazo são confirmados pela loja.
        </p>
      </aside>
    </div>
  );
}
