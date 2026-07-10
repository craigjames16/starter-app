import { createBrowserClient } from "@supabase/ssr";

import { getSupabaseConfig, getSupabaseSetupHint } from "@/lib/supabase/config";
import type { Database } from "@/types/supabase";

export function createClient() {
  const config = getSupabaseConfig();

  if (!config) {
    throw new Error(`Supabase is not configured. ${getSupabaseSetupHint()}`);
  }

  return createBrowserClient<Database>(config.url, config.publishableKey);
}

export function createClientOrNull() {
  const config = getSupabaseConfig();
  if (!config) return null;
  return createBrowserClient<Database>(config.url, config.publishableKey);
}
