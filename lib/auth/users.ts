import { randomUUID } from "crypto";
import type { Collection } from "mongodb";
import type { Role, SessionUser } from "./types";
import { getDb } from "@/lib/db/mongodb";
import { hashPassword, verifyPassword } from "./password";

interface SeedUser extends SessionUser {
  password: string;
}

interface UserDoc extends SeedUser {
  _seed?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const DEFAULT_USERS: SeedUser[] = [
  {
    id: "usr-client",
    email: "cliente@ebenezer.local",
    name: "Cliente Demo",
    password: "cliente123",
    roles: ["client"],
  },
  {
    id: "usr-admin",
    email: "admin@ebenezer.local",
    name: "Admin Demo",
    password: "admin123",
    roles: ["admin"],
  },
  {
    id: "usr-it",
    email: "ti@ebenezer.local",
    name: "TI Demo",
    password: "ti123",
    roles: ["it", "admin"],
  },
];

function hasMongo(): boolean {
  return Boolean(process.env.MONGODB_URI);
}

function parseUsersEnv(): SeedUser[] | null {
  const raw = process.env.AUTH_USERS_JSON;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as SeedUser[];
    if (!Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getSeedUsers(): SeedUser[] {
  return parseUsersEnv() ?? DEFAULT_USERS;
}

async function usersCollection(): Promise<Collection<UserDoc>> {
  const db = await getDb();
  return db.collection<UserDoc>("users");
}

let seedPromise: Promise<void> | null = null;

async function ensureSeedUsers(): Promise<void> {
  if (!hasMongo()) return;
  if (!seedPromise) {
    seedPromise = (async () => {
      const col = await usersCollection();
      await col.createIndex({ id: 1 }, { unique: true });
      await col.createIndex({ email: 1 }, { unique: true });
      const count = await col.countDocuments();
      if (count === 0) {
        const now = new Date();
        const docs: UserDoc[] = getSeedUsers().map((u) => ({
          ...u,
          _seed: true,
          createdAt: now,
          updatedAt: now,
        }));
        if (docs.length > 0) await col.insertMany(docs);
      }
    })().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  await seedPromise;
}

export function sanitizeUser(user: SeedUser): SessionUser {
  const { password: _password, ...safe } = user;
  void _password;
  return safe;
}

export async function findUserByEmail(email: string): Promise<SeedUser | undefined> {
  if (!hasMongo()) {
    return getSeedUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
  }
  try {
    await ensureSeedUsers();
    const col = await usersCollection();
    const doc = await col.findOne({ email: email.toLowerCase() });
    if (doc) return { id: doc.id, email: doc.email, name: doc.name, password: doc.password, roles: doc.roles };
    // fallback: case-insensitive search for legacy docs
    const doc2 = await col.findOne({ email: { $regex: `^${email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" } });
    if (!doc2) return undefined;
    return { id: doc2.id, email: doc2.email, name: doc2.name, password: doc2.password, roles: doc2.roles };
  } catch {
    return getSeedUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
  }
}

export async function findUserById(id: string): Promise<SeedUser | undefined> {
  if (!hasMongo()) {
    return getSeedUsers().find((u) => u.id === id);
  }
  try {
    await ensureSeedUsers();
    const col = await usersCollection();
    const doc = await col.findOne({ id });
    if (!doc) return undefined;
    return { id: doc.id, email: doc.email, name: doc.name, password: doc.password, roles: doc.roles };
  } catch {
    return getSeedUsers().find((u) => u.id === id);
  }
}

export async function verifyCredentials(email: string, password: string): Promise<SessionUser | null> {
  const user = await findUserByEmail(email);
  if (!user || !verifyPassword(password, user.password)) return null;
  return sanitizeUser(user);
}

export async function listUsersSafe(): Promise<SessionUser[]> {
  if (!hasMongo()) {
    return getSeedUsers().map(sanitizeUser);
  }
  try {
    await ensureSeedUsers();
    const col = await usersCollection();
    const docs = await col.find({}, { projection: { password: 0 } }).sort({ createdAt: 1, id: 1 }).toArray();
    return docs.map((d) => ({ id: d.id, email: d.email, name: d.name, roles: d.roles }));
  } catch {
    return getSeedUsers().map(sanitizeUser);
  }
}

export async function createClientUser(input: {
  name: string;
  email: string;
  password: string;
}): Promise<{ ok: true; user: SessionUser } | { ok: false; error: string }> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const password = input.password;

  if (name.length < 2) return { ok: false, error: "Informe seu nome." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Informe um e-mail válido." };
  if (password.length < 8) return { ok: false, error: "A senha deve ter pelo menos 8 caracteres." };

  if (!hasMongo()) {
    const exists = getSeedUsers().some((u) => u.email.toLowerCase() === email);
    if (exists) return { ok: false, error: "Não foi possível criar a conta com este e-mail." };
    return { ok: false, error: "Cadastro indisponível no momento." };
  }

  try {
    await ensureSeedUsers();
    const col = await usersCollection();
    const exists = await col.findOne({ email });
    if (exists) return { ok: false, error: "Não foi possível criar a conta com este e-mail." };

    const now = new Date();
    const doc: UserDoc = {
      id: `usr-${randomUUID()}`,
      name,
      email,
      password: hashPassword(password),
      roles: ["client"],
      createdAt: now,
      updatedAt: now,
    };
    await col.insertOne(doc);
    return { ok: true, user: sanitizeUser(doc) };
  } catch {
    return { ok: false, error: "Não foi possível criar sua conta agora. Tente novamente." };
  }
}

export function roleLabel(role: Role): string {
  if (role === "client") return "Cliente";
  if (role === "admin") return "Admin";
  return "TI";
}
