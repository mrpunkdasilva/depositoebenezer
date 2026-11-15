"use client";

import { unidades } from "@/lib/data";
import { useStore } from "@/context/store-context";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IconClock, IconMapPin, IconStore, IconWhatsApp } from "./icons";

interface UnitSelectorProps {
  compact?: boolean;
  showLabel?: boolean;
  tone?: "default" | "inverse";
  className?: string;
}

const itensUnidade = unidades.map((unidade) => ({
  value: unidade.id,
  label: `${unidade.nome}${unidade.principal ? " (principal)" : ""}`,
}));

export function UnitSelector({
  compact = false,
  showLabel = true,
  tone = "default",
  className,
}: UnitSelectorProps) {
  const { unidadeId, setUnidadeId } = useStore();

  return (
    <div
      className={cn(
        "flex items-center gap-2",
        compact && "max-w-[13.5rem]",
        className,
      )}
    >
      <IconStore
        className={cn(
          compact ? "h-4 w-4" : "h-5 w-5",
          tone === "inverse" ? "text-white" : "text-brand-700",
        )}
      />
      {showLabel ? (
        <span
          className={cn(
            "text-xs font-bold uppercase tracking-wide",
            tone === "inverse" ? "text-white/70" : "text-stone-500",
          )}
        >
          Loja
        </span>
      ) : null}
      <Select
        items={itensUnidade}
        value={unidadeId}
        onValueChange={(value) => {
          if (typeof value === "string") setUnidadeId(value);
        }}
      >
        <SelectTrigger
          aria-label="Escolher loja"
          style={{ color: "#000" }}
          className={cn(
            "min-w-0 flex-1 border-sand-300 bg-white text-black shadow-sm",
            compact ? "h-9 text-xs" : "h-11 text-sm",
          )}
        >
          <SelectValue style={{ color: "#000" }} />
        </SelectTrigger>
        <SelectContent className="text-black">
          {unidades.map((unidade) => (
            <SelectItem
              key={unidade.id}
              value={unidade.id}
              className="text-black"
            >
              {unidade.nome}
              {unidade.principal ? " (principal)" : ""}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function SelectedUnitSummary({
  className = "",
}: {
  className?: string;
}) {
  const { unidade } = useStore();

  return (
    <div
      className={`rounded-xl border border-sand-200 bg-sand-50 p-3.5 ${className}`}
    >
      <p className="text-sm font-black text-brand-950">{unidade.nome}</p>
      <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-stone-600">
        <IconMapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-700" />
        {unidade.endereco} — {unidade.bairro}
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-600">
        <IconClock className="h-3.5 w-3.5 shrink-0 text-brand-700" />
        {unidade.status === "confirmar"
          ? "Consulte o horário pelo WhatsApp"
          : unidade.horario}
      </p>
      <a
        href={`https://wa.me/${unidade.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:text-brand-900"
      >
        <IconWhatsApp className="h-3.5 w-3.5" />
        Falar com esta loja
      </a>
    </div>
  );
}
