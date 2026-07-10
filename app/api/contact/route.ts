import { NextResponse } from "next/server";
import { z } from "zod";

import { logger } from "@/lib/logger";
import { rateLimit } from "@/lib/rate-limit";
import { createClientOrNull } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email(),
  message: z.string().trim().min(10).max(5000),
});

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (!rateLimit(`contact-api:${ip}`, 5, 60_000)) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    logger.info("Contact API submission (mock mode)", {
      email: parsed.data.email,
      messageLength: parsed.data.message.length,
    });
    return NextResponse.json({ ok: true, mode: "mock" });
  }

  const supabase = await createClientOrNull();
  if (!supabase) {
    return NextResponse.json({ error: "Service unavailable." }, { status: 503 });
  }

  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message,
    status: "new",
  });

  if (error) {
    logger.error("Contact API insert failed", { code: error.code });
    return NextResponse.json({ error: "Unable to save message." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
