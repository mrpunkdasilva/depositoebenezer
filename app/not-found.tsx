import Link from "next/link";
import { Container, ButtonLink } from "@/components/ui";
import { IconArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="py-20">
      <Container className="text-center">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-700">
          Erro 404
        </p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-brand-950 sm:text-4xl">
          Página não encontrada
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone-600">
          Essa página não existe ou o endereço mudou. Volte ao início ou
          encontre o material no catálogo.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/catalogo">
            Ver catálogo
            <IconArrowRight className="h-4 w-4" />
          </ButtonLink>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-brand-200 bg-white px-5 py-3 text-sm font-bold text-brand-800 transition hover:border-brand-300 hover:bg-brand-50"
          >
            Voltar ao início
          </Link>
        </div>
      </Container>
    </section>
  );
}
