import { PageHeroSkeleton, QuoteFormSkeleton } from "@/components/skeletons";

export default function Loading() {
  return (
    <>
      <PageHeroSkeleton tone="light" />
      <section className="py-8 sm:py-10">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <QuoteFormSkeleton />
        </div>
      </section>
    </>
  );
}
