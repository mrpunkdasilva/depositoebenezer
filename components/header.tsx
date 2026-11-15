"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Calculator,
  ClipboardList,
  House,
  Info,
  MapPin,
  Menu as MenuIcon,
  PackageSearch,
  type LucideIcon,
} from "lucide-react";
import { navegacao, site } from "@/lib/site";
import { useStore } from "@/context/store-context";
import { UnitSelector } from "./unit-selector";
import { IconWhatsApp } from "./icons";

const ICONES_MENU: Record<string, LucideIcon> = {
  "/": House,
  "/catalogo": PackageSearch,
  "/calculadora": Calculator,
  "/unidades": MapPin,
  "/sobre": Info,
  "/orcamento": ClipboardList,
};

export function Header() {
  const { itemCount, hydrated } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-sand-50/95 backdrop-blur">
      <div className="bg-brand-900 text-brand-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2 text-[11px] font-semibold sm:px-6">
          <span className="truncate">
            3 lojas em {site.cidade}/{site.uf}
          </span>
          <a
            href={`https://wa.me/${site.whatsappCentral}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Falar no WhatsApp"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-white/20 sm:text-xs"
          >
            <IconWhatsApp className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            <span className="hidden min-[460px]:inline">Falar no WhatsApp</span>
            <span className="min-[460px]:hidden">WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
        <Link
          href="/"
          aria-label="Depósito Ebenezer — Início"
          className="mr-auto flex min-w-0 shrink-0 items-center gap-2 sm:gap-3"
        >
          <Image
            src="/no-bg-icon.png"
            alt=""
            width={500}
            height={500}
            priority
            className="h-10 w-10 object-contain transition-transform duration-300 hover:scale-105 sm:h-12 sm:w-12 lg:h-14 lg:w-14"
          />
          <span className="min-w-0 leading-none">
            <span className="block text-[9px] font-black uppercase tracking-[0.18em] text-brand-700 sm:text-[10px] sm:tracking-[0.22em]">
              Depósito
            </span>
            <span className="block truncate text-lg font-black tracking-tight text-brand-950 sm:text-xl">
              Ebenezer
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navegacao.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-stone-600 transition hover:bg-brand-50 hover:text-brand-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <UnitSelector compact />
        </div>

        <Link
          href="/orcamento"
          aria-label="Meu orçamento"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent-400 px-2.5 py-2 text-xs font-bold text-brand-950 shadow-sm transition hover:bg-accent-300 sm:gap-2 sm:px-3 sm:text-sm"
        >
          <span className="hidden sm:inline">Orçamento</span>
          <span className="sm:hidden">Lista</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-950/15 px-1 text-[10px] font-black sm:text-[11px]">
            {hydrated ? (
              itemCount
            ) : (
              <span className="skeleton h-3 w-3 rounded-full" aria-hidden />
            )}
          </span>
        </Link>

        <details className="relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-lg border border-sand-300 bg-white px-2.5 py-2 text-xs font-bold text-stone-700 shadow-sm">
            <MenuIcon className="h-4 w-4" />
            Menu
          </summary>
          <div className="absolute right-0 mt-2 w-[min(15rem,calc(100vw-1.5rem))] rounded-xl border border-sand-200 bg-white p-2 shadow-xl">
            <div className="px-2 py-2 md:hidden">
              <UnitSelector />
            </div>
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-brand-50 hover:text-brand-800"
            >
              <House className="h-4 w-4 shrink-0 text-brand-700" />
              Início
            </Link>
            {navegacao.map((item) => {
              const Icone = ICONES_MENU[item.href];
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-brand-50 hover:text-brand-800"
                >
                  <Icone className="h-4 w-4 shrink-0 text-brand-700" />
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/orcamento"
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-brand-50 hover:text-brand-800"
            >
              <ClipboardList className="h-4 w-4 shrink-0 text-brand-700" />
              Meu orçamento
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
