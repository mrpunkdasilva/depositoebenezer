import { getCurrentUser } from "@/lib/auth";
import { Header } from "./header";

export async function HeaderWithAuth() {
  const user = await getCurrentUser();
  return <Header user={user} />;
}
