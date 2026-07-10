import "server-only";

import { createClient as createSupabaseClient } from "@supabase/supabase-js";

import {
  getSupabaseSecretKey,
  getSupabaseUrl,
  hasSupabaseAdminConfig,
} from "@/lib/supabase/keys";
import type { Database } from "@/types/supabase";

function adminConfigError(): string {
  return (
    "Supabase admin client requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY. See docs/setup/03-supabase-setup.md."
  );
}

export function createAdminClient() {
  const url = getSupabaseUrl();
  const secretKey = getSupabaseSecretKey();

  if (!url || !secretKey) {
    throw new Error(adminConfigError());
  }

  return createSupabaseClient<Database>(url, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export function createAdminClientOrNull() {
  if (!hasSupabaseAdminConfig()) {
    return null;
  }

  const url = getSupabaseUrl()!;
  const secretKey = getSupabaseSecretKey()!;

  return createSupabaseClient<Database>(url, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
