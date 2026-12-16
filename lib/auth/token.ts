import type { Role, Session, SessionUser } from "./types";

export const SESSION_COOKIE = "ebenezer_session";
export const DEFAULT_MAX_AGE = 60 * 60 * 24 * 7;

function getSecret(): string {
  return process.env.AUTH_SECRET || "dev-insecure-secret-change-me";
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(str: string): Uint8Array {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function encodeJson(payload: object): string {
  return bytesToBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
}

function decodeJson<T>(str: string): T {
  return JSON.parse(new TextDecoder().decode(base64UrlToBytes(str))) as T;
}

async function hmac(data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return bytesToBase64Url(new Uint8Array(sig));
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

export async function signSession(user: SessionUser, maxAge = DEFAULT_MAX_AGE): Promise<string> {
  const session: Session = { user, expiresAt: Date.now() + maxAge * 1000 };
  const body = encodeJson(session);
  const sig = await hmac(body);
  return `${body}.${sig}`;
}

export interface VerifiedSession {
  userId: string;
  roles: Role[];
  expiresAt: number;
}

export async function verifySessionToken(token: string): Promise<VerifiedSession | null> {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = await hmac(body);
  if (!timingSafeEqual(sig, expected)) return null;
  try {
    const session = decodeJson<Session>(body);
    if (!session?.user?.id || !session.expiresAt) return null;
    if (Date.now() > session.expiresAt) return null;
    return { userId: session.user.id, roles: session.user.roles ?? [], expiresAt: session.expiresAt };
  } catch {
    return null;
  }
}

export function canAccessRoles(roles: Role[] | null | undefined, allowed: Role[]): boolean {
  if (!roles) return false;
  if (allowed.length === 0) return true;
  return allowed.some((r) => roles.includes(r));
}
