"use server";

import { headers } from "next/headers";
import { z } from "zod";

import { logger } from "@/lib/logger";
import { rateLimit } from "@/lib/rate-limit";
import { createClientOrNull } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(100),
  email: z.string().trim().email("Enter a valid email."),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(5000),
});

export type ContactActionState = {
  error?: string;
  success?: string;
};

export async function submitContactAction(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid form submission." };
  }

  const headerStore = await headers();
  const ip =
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headerStore.get("x-real-ip") ??
    "unknown";

  if (!rateLimit(`contact:${ip}`, 5, 60_000)) {
    return { error: "Too many requests. Please try again in a minute." };
  }

  const payload = parsed.data;

  if (!isSupabaseConfigured()) {
    return {
      success:
        "Message received in mock mode. Connect Supabase to persist contact messages.",
    };
  }

  const supabase = await createClientOrNull();
  if (!supabase) {
    return { error: "Unable to submit message right now." };
  }

  const { error } = await supabase.from("contact_messages").insert({
    name: payload.name,
    email: payload.email,
    message: payload.message,
    status: "new",
  });

  if (error) {
    logger.error("Contact form insert failed", { code: error.code });
    return { error: "Unable to submit message right now." };
  }

  return {
    success: "Thanks for reaching out. We will get back to you soon.",
  };
}
