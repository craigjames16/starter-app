"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { writeAuditEvent } from "@/lib/admin/audit";
import { requireAdmin } from "@/lib/auth/guards";
import { logger } from "@/lib/logger";
import { canChangeUserRole, isValidAppRole } from "@/lib/permissions/rbac";
import { createAdminClient } from "@/lib/supabase/admin";

const roleChangeSchema = z.object({
  userId: z.string().uuid("Invalid user id."),
  role: z.string().refine(isValidAppRole, "Invalid role."),
});

export type RoleChangeActionState = {
  error?: string;
  success?: string;
};

export async function updateUserRoleAction(
  _prevState: RoleChangeActionState,
  formData: FormData,
): Promise<RoleChangeActionState> {
  const { user: actor } = await requireAdmin();

  const parsed = roleChangeSchema.safeParse({
    userId: formData.get("userId"),
    role: formData.get("role"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid submission." };
  }

  const { userId, role } = parsed.data;
  const permission = canChangeUserRole(actor.id, userId, role);

  if (!permission.allowed) {
    return { error: permission.reason };
  }

  const admin = createAdminClient();

  const { data: existing, error: lookupError } = await admin
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  if (lookupError) {
    logger.error("Admin role lookup failed", { code: lookupError.code });
    return { error: "Unable to load user." };
  }

  if (!existing) {
    return { error: "User not found." };
  }

  if (existing.role === role) {
    return { success: "Role is already set to that value." };
  }

  const { error: updateError } = await admin
    .from("profiles")
    .update({ role })
    .eq("id", userId);

  if (updateError) {
    logger.error("Admin role update failed", { code: updateError.code });
    return { error: "Unable to update role." };
  }

  try {
    await writeAuditEvent({
      actorId: actor.id,
      action: "role.change",
      targetType: "profile",
      targetId: userId,
      metadata: {
        from: existing.role,
        to: role,
      },
    });
  } catch (error) {
    logger.error("Role updated but audit failed", {
      message: error instanceof Error ? error.message : "unknown",
    });
    return {
      error:
        "Role was updated but audit logging failed. Check server logs and retry if needed.",
    };
  }

  revalidatePath("/admin/users");
  revalidatePath(`/admin/users/${userId}`);
  revalidatePath("/admin");

  return { success: "Role updated." };
}
