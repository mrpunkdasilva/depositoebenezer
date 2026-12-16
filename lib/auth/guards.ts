import { redirect } from "next/navigation";
import type { Role, SessionUser } from "./types";
import { canAccessRoles, getCurrentUser } from "./session";

export async function requireUser(nextPath?: string): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect(nextPath ? `/login?next=${encodeURIComponent(nextPath)}` : "/login");
  }
  return user;
}

export async function requireRole(roles: Role[], nextPath?: string): Promise<SessionUser> {
  const user = await requireUser(nextPath);
  if (!canAccessRoles(user.roles, roles)) {
    redirect("/unauthorized");
  }
  return user;
}
