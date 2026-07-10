import type { AppRole } from "@/types/supabase";

export const ROLES = {
  USER: "user",
  ADMIN: "admin",
} as const satisfies Record<string, AppRole>;

export function isAdminRole(role: AppRole | null | undefined): boolean {
  return role === ROLES.ADMIN;
}
