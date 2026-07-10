import {
  getSupabasePublishableKey,
  getSupabaseUrl,
  hasSupabaseClientConfig,
} from "@/lib/supabase/keys";

export type SupabaseConfig = {
  url: string;
  publishableKey: string;
};

export function getSupabaseConfig(): SupabaseConfig | null {
  const url = getSupabaseUrl();
  const publishableKey = getSupabasePublishableKey();

  if (!url || !publishableKey) {
    return null;
  }

  return { url, publishableKey };
}

export function isSupabaseConfigured(): boolean {
  return hasSupabaseClientConfig();
}

export function getSupabaseSetupHint(): string {
  return "See docs/setup/03-supabase-setup.md.";
}
