import "server-only";

import type { Json } from "@/types/supabase";

import { logger } from "@/lib/logger";
import { createAdminClient } from "@/lib/supabase/admin";

type AuditEventInput = {
  actorId: string;
  action: string;
  targetType: string;
  targetId?: string;
  metadata?: Record<string, unknown>;
};

export async function writeAuditEvent(input: AuditEventInput): Promise<void> {
  const admin = createAdminClient();

  const { error } = await admin.from("admin_audit_events").insert({
    actor_id: input.actorId,
    action: input.action,
    target_type: input.targetType,
    target_id: input.targetId ?? null,
    metadata: (input.metadata ?? {}) as Json,
  });

  if (error) {
    logger.error("Admin audit event insert failed", { code: error.code });
    throw new Error("Failed to write audit event.");
  }
}
