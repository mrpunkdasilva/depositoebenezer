export type Role = "client" | "admin" | "it";

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  roles: Role[];
}

export interface Session {
  user: SessionUser;
  expiresAt: number;
}

export const ALL_ROLES: Role[] = ["client", "admin", "it"];

export function hasAnyRole(user: SessionUser | null | undefined, roles: Role[]): boolean {
  if (!user) return false;
  return roles.some((role) => user.roles.includes(role));
}

export function isRole(value: string): value is Role {
  return value === "client" || value === "admin" || value === "it";
}
