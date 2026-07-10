function firstNonEmpty(...values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    if (value && value.trim() !== "") {
      return value.trim();
    }
  }
  return undefined;
}

export function getSupabaseUrl(): string | undefined {
  return firstNonEmpty(process.env.NEXT_PUBLIC_SUPABASE_URL);
}

export function getSupabasePublishableKey(): string | undefined {
  return firstNonEmpty(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
}

export function getSupabaseSecretKey(): string | undefined {
  return firstNonEmpty(process.env.SUPABASE_SECRET_KEY);
}

export function hasSupabaseClientConfig(): boolean {
  return Boolean(getSupabaseUrl() && getSupabasePublishableKey());
}

export function hasSupabaseAdminConfig(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseSecretKey());
}
