import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "skeleton",
        inverse && "skeleton-inverse",
        className ?? "rounded-lg",
      )}
    />
  );
}

export function ProductCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-3xl border border-sand-200 bg-white",
        className,
      )}
    >
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="mt-2 h-3 w-full" />
        <Skeleton className="mt-1.5 h-3 w-2/3" />
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-2.5 w-14" />
            <Skeleton className="h-5 w-24 max-w-full" />
            <Skeleton className="h-2.5 w-16" />
          </div>
          <Skeleton className="h-11 w-11 shrink-0 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({
  count = 8,
  className,
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-label="Carregando materiais"
      className={cn("grid gap-4", className)}
    >
      <span className="sr-only">Carregando materiais...</span>
      {Array.from({ length: count }, (_, indice) => (
        <ProductCardSkeleton key={indice} />
      ))}
    </div>
  );
}

export function UnitCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex h-full flex-col rounded-2xl border border-sand-200 bg-white p-5"
    >
      <Skeleton className="h-6 w-3/5" />
      <Skeleton className="mt-2 h-3 w-2/5" />
      <div className="mt-5 space-y-3">
        <div className="flex gap-2">
          <Skeleton className="h-4 w-4 shrink-0 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-4 w-4 shrink-0 rounded-full" />
          <Skeleton className="h-3 w-3/4" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-4 w-4 shrink-0 rounded-full" />
          <Skeleton className="h-3 w-2/5" />
        </div>
      </div>
      <div className="mt-auto flex gap-2 pt-5">
        <Skeleton className="h-8 w-24 rounded-full" />
        <Skeleton className="h-8 w-28 rounded-full" />
      </div>
    </div>
  );
}

export function PageHeroSkeleton({
  tone = "dark",
  withSelector = false,
}: {
  tone?: "dark" | "light";
  withSelector?: boolean;
}) {
  const inverse = tone === "dark";

  return (
    <section
      className={cn(
        "py-10 sm:py-12",
        inverse
          ? "border-b border-brand-900 bg-brand-950"
          : "border-b border-sand-200 bg-white",
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Skeleton inverse={inverse} className="h-3 w-40 max-w-full" />
        <Skeleton
          inverse={inverse}
          className="mt-4 h-8 w-64 max-w-full sm:h-9"
        />
        <Skeleton inverse={inverse} className="mt-4 h-4 w-full max-w-xl" />
        <Skeleton inverse={inverse} className="mt-2 h-4 w-2/3 max-w-md" />
        {withSelector ? (
          <Skeleton
            inverse={inverse}
            className="mt-6 h-11 w-full max-w-sm rounded-xl"
          />
        ) : null}
      </div>
    </section>
  );
}

export function HomePageSkeleton() {
  return (
    <>
      <section className="bg-brand-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Skeleton inverse className="h-6 w-44 rounded-full" />
            <Skeleton inverse className="mt-5 h-11 w-full max-w-2xl" />
            <Skeleton inverse className="mt-3 h-11 w-5/6 max-w-xl" />
            <Skeleton inverse className="mt-6 h-4 w-full max-w-lg" />
            <Skeleton inverse className="mt-2 h-4 w-4/5 max-w-md" />
            <div className="mt-7 flex flex-wrap gap-3">
              <Skeleton inverse className="h-11 w-36 rounded-full" />
              <Skeleton inverse className="h-11 w-40 rounded-full" />
            </div>
            <div className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div className="space-y-2">
                <Skeleton inverse className="h-2.5 w-16" />
                <Skeleton inverse className="h-7 w-14" />
              </div>
              <div className="space-y-2">
                <Skeleton inverse className="h-2.5 w-12" />
                <Skeleton inverse className="h-7 w-8" />
              </div>
              <div className="space-y-2">
                <Skeleton inverse className="h-2.5 w-14" />
                <Skeleton inverse className="h-7 w-10" />
              </div>
            </div>
          </div>
          <Skeleton
            inverse
            className="h-[22rem] w-full rounded-3xl sm:h-[26rem]"
          />
        </div>
      </section>

      <section className="border-b border-sand-200 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, indice) => (
            <div key={indice} className="flex items-start gap-3">
              <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-3/5" />
                <Skeleton className="h-3 w-full" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="mt-3 h-8 w-2/3 max-w-md" />
          <div className="mt-7 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, indice) => (
              <ProductCardSkeleton key={indice} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function CatalogPageSkeleton() {
  return (
    <>
      <PageHeroSkeleton tone="dark" withSelector />
      <section className="py-8 sm:py-10">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Skeleton className="h-32 w-full rounded-2xl" />
          <div className="mt-5 flex items-center justify-between gap-3">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-20" />
          </div>
          <ProductGridSkeleton
            count={8}
            className="mt-4 grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-4"
          />
        </div>
      </section>
    </>
  );
}

export function ProductPageSkeleton() {
  return (
    <>
      <section className="py-8 sm:py-10">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Skeleton className="h-3 w-64 max-w-full" />
          <div className="mt-6 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
            <div>
              <Skeleton className="aspect-square w-full rounded-3xl" />
              <Skeleton className="mx-auto mt-3 h-3 w-56 max-w-full" />
            </div>
            <div>
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
              <Skeleton className="mt-4 h-9 w-4/5" />
              <Skeleton className="mt-3 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-5/6" />
              <Skeleton className="mt-6 h-32 w-full rounded-2xl" />
              <div className="mt-5 flex flex-wrap gap-3">
                <Skeleton className="h-10 w-36 rounded-full" />
                <Skeleton className="h-11 w-full rounded-full sm:w-52" />
              </div>
              <Skeleton className="mt-6 h-40 w-full rounded-2xl" />
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {Array.from({ length: 4 }, (_, indice) => (
                  <Skeleton key={indice} className="h-4 w-2/3" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-sand-200 bg-white py-12">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Skeleton className="h-8 w-56" />
          <ProductGridSkeleton
            count={4}
            className="mt-5 grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4"
          />
        </div>
      </section>
    </>
  );
}

export function QuoteViewSkeleton() {
  return (
    <div
      role="status"
      aria-label="Carregando orçamento"
      className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-start"
    >
      <span className="sr-only">Carregando seu orçamento...</span>
      <div className="rounded-2xl border border-sand-200 bg-white">
        <div className="flex items-center justify-between gap-3 border-b border-sand-200 px-5 py-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-3.5 w-14" />
        </div>
        <div className="divide-y divide-sand-100">
          {Array.from({ length: 3 }, (_, indice) => (
            <div
              key={indice}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <Skeleton className="h-14 w-14 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <Skeleton className="h-8 w-24 rounded-full" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-8 w-8 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-sand-200 bg-white p-5">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="mt-4 h-11 w-full rounded-xl" />
        <Skeleton className="mt-3 h-20 w-full rounded-xl" />
        <div className="mt-4 space-y-3 border-t border-sand-200 pt-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
        <Skeleton className="mt-4 h-11 w-full rounded-full" />
        <Skeleton className="mx-auto mt-2 h-2.5 w-4/5" />
      </div>
    </div>
  );
}

export function QuoteFormSkeleton() {
  return (
    <div
      role="status"
      aria-label="Carregando formulário de orçamento"
      className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start"
    >
      <span className="sr-only">Carregando seu orçamento...</span>
      <div className="rounded-2xl border border-sand-200 bg-white p-5 sm:p-6">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="mt-2 h-4 w-3/4" />
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 2 }, (_, indice) => (
            <div key={indice} className="space-y-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-11 w-full rounded-xl" />
            </div>
          ))}
        </div>
        <div className="mt-5 space-y-2">
          <Skeleton className="h-3 w-32" />
          <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
            <Skeleton className="h-12 w-full rounded-xl" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-11 w-full rounded-xl" />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 2 }, (_, indice) => (
            <div key={indice} className="space-y-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-11 w-full rounded-xl" />
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-24 w-full rounded-xl" />
        </div>
        <Skeleton className="mt-5 h-11 w-full rounded-full" />
      </div>

      <div className="rounded-2xl border border-sand-200 bg-white p-5">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="mt-4 h-20 w-full rounded-xl" />
        <div className="mt-4 space-y-3">
          {Array.from({ length: 3 }, (_, indice) => (
            <Skeleton key={indice} className="h-8 w-full" />
          ))}
        </div>
        <Skeleton className="mt-4 h-16 w-full rounded-xl" />
        <Skeleton className="mt-4 h-32 w-full rounded-xl" />
      </div>
    </div>
  );
}

export function ContentPageSkeleton({ cards = false }: { cards?: boolean }) {
  return (
    <>
      <PageHeroSkeleton tone="dark" />
      <section className="py-10 sm:py-12">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          {cards ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }, (_, indice) => (
                <UnitCardSkeleton key={indice} />
              ))}
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-8 w-2/3 max-w-md" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
              <Skeleton className="h-64 w-full rounded-2xl" />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
