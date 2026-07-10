import "server-only";

import { createClientOrNull } from "@/lib/supabase/server";
import type { Subscription } from "@/types/supabase";

export async function getSubscriptionForUser(
  userId: string,
): Promise<Subscription | null> {
  const supabase = await createClientOrNull();
  if (!supabase) {
    return null;
  }

  const { data } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  return data;
}
