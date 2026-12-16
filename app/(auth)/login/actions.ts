"use server";

import { redirect } from "next/navigation";
import { setSessionCookie, verifyCredentials, createClientUser } from "@/lib/auth";

export interface AuthState {
  error?: string;
}

function safeNext(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return "/";
  return next;
}

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(String(formData.get("next") ?? ""));

  const user = await verifyCredentials(email, password);
  if (!user) {
    return { error: "E-mail ou senha inválidos." };
  }

  await setSessionCookie(user);
  redirect(next);
}

export async function signupAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const next = safeNext(String(formData.get("next") ?? ""));

  if (password !== confirm) {
    return { error: "As senhas não coincidem." };
  }

  const result = await createClientUser({ name, email, password });
  if (!result.ok) {
    return { error: result.error };
  }

  await setSessionCookie(result.user);
  redirect(next || "/conta");
}

export async function logoutAction() {
  const { clearSessionCookie } = await import("@/lib/auth");
  await clearSessionCookie();
  redirect("/");
}
