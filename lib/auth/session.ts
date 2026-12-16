import { cookies } from "next/headers";
import type { SessionUser } from "./types";
import { findUserById } from "./users";
import { DEFAULT_MAX_AGE, SESSION_COOKIE, signSession, verifySessionToken } from "./token";

export { SESSION_COOKIE, canAccessRoles } from "./token";

export async function getCurrentUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const verified = await verifySessionToken(token);
  if (!verified) return null;
  const fresh = await findUserById(verified.userId);
  if (!fresh) return null;
  return { id: fresh.id, email: fresh.email, name: fresh.name, roles: fresh.roles };
}

export async function getSession() {
  const user = await getCurrentUser();
  return user ? { user } : null;
}

export async function setSessionCookie(user: SessionUser): Promise<void> {
  const token = await signSession(user, DEFAULT_MAX_AGE);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DEFAULT_MAX_AGE,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
