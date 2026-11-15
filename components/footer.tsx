import Link from "next/link";
import Image from "next/image";
import { site, navegacao } from "@/lib/site";
import { unidades } from "@/lib/data";
import { IconMapPin, IconPhone, IconWhatsApp } from "./icons";

const ANO_ATUAL = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-20 bg-brand-950 text-brand-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/no-bg-icon.png"
                alt=""
                width={500}
                height={500}
                className="h-11 w-11 object-contain"
              />
              <div className="leading-none">
                <span className="block text-[10px] font-black uppercase tracking-[0.22em] text-brand-300">
                  Depósito
                </span>
                <span className="block text-xl font-black">Ebenezer</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-brand-100/80">
              Do alicerce ao acabamento, ao lado de quem constrói em{" "}
              {site.cidade} desde {site.desde}.
            </p>
            <p className="mt-4 text-xs text-brand-200/70">
              CNPJ {site.cnpj}
              <br />
              {site.razaoSocial}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.18em] text-brand-300">
              Unidades
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {unidades.map((unidade) => (
                <li key={unidade.id}>
                  <Link
                    href={`/unidades#${unidade.id}`}
                    className="font-bold hover:text-accent-300"
                  >
                    {unidade.nome}
                  </Link>
                  <p className="mt-0.5 flex items-start gap-1.5 text-xs leading-relaxed text-brand-100/70">
                    <IconMapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    {unidade.endereco} — {unidade.bairro}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.18em] text-brand-300">
              Navegar
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent-300">
                  Início
                </Link>
              </li>
              {navegacao.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-accent-300">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/orcamento" className="hover:text-accent-300">
                  Meu orçamento
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.18em] text-brand-300">
              Fale com a loja
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`https://wa.me/${site.whatsappCentral}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-accent-300"
                >
                  <IconWhatsApp className="h-4 w-4" />
                  Falar no WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2 text-brand-100/80">
                <IconPhone className="h-4 w-4" />
                (11) 4608-9757
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-brand-100/80 hover:text-accent-300"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-100/80 hover:text-accent-300"
                >
                  Instagram @depositoebenezeroficial
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs leading-relaxed text-brand-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Preços e disponibilidade sujeitos a confirmação no WhatsApp. Imagens
            ilustrativas.
          </p>
          <p>
            © {ANO_ATUAL} {site.nome}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
