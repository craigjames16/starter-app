import "server-only";

import { z } from "zod";

const serverSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  APP_ENV: z
    .enum(["development", "staging", "production"])
    .default("development"),
  APP_URL: z.string().url().optional(),

  SUPABASE_SECRET_KEY: z.string().min(1).optional(),

  STRIPE_SECRET_KEY: z.string().min(1).optional(),
  STRIPE_WEBHOOK_SECRET: z.string().min(1).optional(),
  STRIPE_PRICE_PRO: z.string().optional(),

  ADMIN_BOOTSTRAP_EMAIL: z.string().email().optional(),
});

export type ServerEnv = z.infer<typeof serverSchema>;

export type ServiceMode = "mock" | "live";

export type ServiceStatus = {
  supabase: ServiceMode;
  stripe: ServiceMode;
};

let cachedServerEnv: ServerEnv | null = null;

function emptyToUndefined(value: string | undefined) {
  if (!value || value.trim() === "") {
    return undefined;
  }
  return value;
}

export function getServerEnv(): ServerEnv {
  if (cachedServerEnv) {
    return cachedServerEnv;
  }

  cachedServerEnv = serverSchema.parse({
    NODE_ENV: process.env.NODE_ENV,
    APP_ENV: emptyToUndefined(process.env.APP_ENV),
    APP_URL: emptyToUndefined(process.env.APP_URL),
    SUPABASE_SECRET_KEY: emptyToUndefined(process.env.SUPABASE_SECRET_KEY),
    STRIPE_SECRET_KEY: emptyToUndefined(process.env.STRIPE_SECRET_KEY),
    STRIPE_WEBHOOK_SECRET: emptyToUndefined(process.env.STRIPE_WEBHOOK_SECRET),
    STRIPE_PRICE_PRO: emptyToUndefined(process.env.STRIPE_PRICE_PRO),
    ADMIN_BOOTSTRAP_EMAIL: emptyToUndefined(process.env.ADMIN_BOOTSTRAP_EMAIL),
  });

  return cachedServerEnv;
}

import { hasSupabaseClientConfig } from "@/lib/supabase/keys";

export function getServiceStatus(): ServiceStatus {
  const env = getServerEnv();

  return {
    supabase: hasSupabaseClientConfig() ? "live" : "mock",
    stripe: env.STRIPE_SECRET_KEY ? "live" : "mock",
  };
}

export function isMockMode(): boolean {
  const services = getServiceStatus();
  return Object.values(services).every((mode) => mode === "mock");
}

export function getAppUrl(fallback = "http://localhost:3000"): string {
  const env = getServerEnv();
  return env.APP_URL ?? process.env.NEXT_PUBLIC_APP_URL ?? fallback;
}
