import type { Unidade } from "@/lib/types";
import { IconClock, IconMapPin, IconPhone, IconWhatsApp } from "./icons";

export function UnitCard({ unidade, id }: { unidade: Unidade; id?: string }) {
  return (
    <article
      id={id}
      className="flex h-full scroll-mt-32 flex-col rounded-2xl border border-sand-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-black text-brand-950">{unidade.nome}</h3>
          <p className="text-xs font-semibold text-stone-500">
            {unidade.bairro} · {unidade.cidade}/{unidade.uf}
          </p>
        </div>
        {unidade.status === "confirmar" ? (
          <span className="rounded-full bg-accent-100 px-2 py-1 text-[10px] font-black uppercase tracking-wide text-accent-700">
            Consulte o horário
          </span>
        ) : null}
      </div>

      <ul className="mt-4 space-y-2.5 text-sm text-stone-600">
        <li className="flex items-start gap-2">
          <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
          <span>
            {unidade.endereco}
            <br />
            {unidade.bairro} — CEP {unidade.cep}
          </span>
        </li>
        <li className="flex items-start gap-2">
          <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
          <span>
            {unidade.status === "confirmar"
              ? "Consulte o horário pelo WhatsApp"
              : unidade.horario}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <IconPhone className="h-4 w-4 shrink-0 text-brand-700" />
          <a href={`tel:${unidade.telefone.replace(/\D/g, "")}`}>
            {unidade.telefone}
          </a>
        </li>
      </ul>

      {unidade.status === "confirmado" && unidade.observacao ? (
        <p className="mt-3 rounded-lg bg-sand-50 px-3 py-2 text-[11px] leading-relaxed text-stone-500">
          {unidade.observacao}
        </p>
      ) : null}

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <a
          href={`https://wa.me/${unidade.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-accent-400 px-3.5 py-2 text-xs font-bold text-brand-950 transition hover:bg-accent-300"
        >
          <IconWhatsApp className="h-3.5 w-3.5" />
          Falar com esta loja
        </a>
        <a
          href={unidade.mapaUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-sand-300 bg-white px-3.5 py-2 text-xs font-bold text-brand-800 transition hover:border-brand-300 hover:bg-brand-50"
        >
          <IconMapPin className="h-3.5 w-3.5" />
          Como chegar
        </a>
      </div>
    </article>
  );
}
