import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

async function HeaderWithUser() {
  const user = await getCurrentUser();
  return <Header user={user} />;
}

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only rounded-lg bg-brand-800 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        Pular para o conteúdo
      </a>
      <Suspense fallback={<Header user={null} />}>
        <HeaderWithUser />
      </Suspense>
      <main id="conteudo">{children}</main>
      <Footer />
    </>
  );
}
