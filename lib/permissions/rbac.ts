import type { AppRole } from "@/types/supabase";

import { isAdminRole, ROLES } from "@/lib/permissions/roles";

export function canAccessAdmin(role: AppRole | null | undefined): boolean {
  return isAdminRole(role);
}

export function isValidAppRole(value: string): value is AppRole {
  return value === ROLES.USER || value === ROLES.ADMIN;
}

export function canChangeUserRole(
  actorId: string,
  targetUserId: string,
  nextRole: AppRole,
): { allowed: true } | { allowed: false; reason: string } {
  if (!isValidAppRole(nextRole)) {
    return { allowed: false, reason: "Invalid role." };
  }

  if (actorId === targetUserId && nextRole !== ROLES.ADMIN) {
    return {
      allowed: false,
      reason: "You cannot remove your own admin access. Ask another admin.",
    };
  }

  return { allowed: true };
}
