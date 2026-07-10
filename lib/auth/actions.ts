"use server";

import { redirect } from "next/navigation";

import { getAppUrl } from "@/lib/env/server";
import { logger } from "@/lib/logger";
import { createAdminClientOrNull } from "@/lib/supabase/admin";
import { createClientOrNull } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export type AuthActionState = {
  error?: string;
  success?: string;
};

function authNotConfigured(): AuthActionState {
  return {
    error:
      "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. See docs/setup/03-supabase-setup.md.",
  };
}

async function maybeBootstrapAdmin(userId: string, email: string) {
  const bootstrapEmail = process.env.ADMIN_BOOTSTRAP_EMAIL;
  if (!bootstrapEmail || email.toLowerCase() !== bootstrapEmail.toLowerCase()) {
    return;
  }

  const admin = createAdminClientOrNull();
  if (!admin) return;

  await admin.from("profiles").update({ role: "admin" }).eq("id", userId);
}

export async function signUpAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!isSupabaseConfigured()) return authNotConfigured();

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const displayName = String(formData.get("displayName") ?? "").trim();

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  const supabase = await createClientOrNull();
  if (!supabase) return authNotConfigured();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: displayName ? { display_name: displayName } : undefined,
      emailRedirectTo: `${getAppUrl()}/auth/callback`,
    },
  });

  if (error) {
    return { error: error.message };
  }

  if (data.user) {
    await maybeBootstrapAdmin(data.user.id, email);
  }

  if (data.session) {
    redirect("/dashboard");
  }

  return {
    success:
      "Check your email to confirm your account, then sign in.",
  };
}

export async function signInAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!isSupabaseConfigured()) return authNotConfigured();

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const supabase = await createClientOrNull();
  if (!supabase) return authNotConfigured();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: error.message };
  }

  redirect("/dashboard");
}

export async function signOutAction() {
  const supabase = await createClientOrNull();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/login");
}

export async function forgotPasswordAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!isSupabaseConfigured()) return authNotConfigured();

  const email = String(formData.get("email") ?? "").trim();

  if (!email) {
    return { error: "Email is required." };
  }

  const supabase = await createClientOrNull();
  if (!supabase) return authNotConfigured();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getAppUrl()}/auth/callback?next=/reset-password`,
  });

  if (error) {
    logger.error("Password reset request failed", { message: error.message });
  }

  return {
    success: "If an account exists for that email, a reset link has been sent.",
  };
}

export async function resetPasswordAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!isSupabaseConfigured()) return authNotConfigured();

  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!password || password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  const supabase = await createClientOrNull();
  if (!supabase) return authNotConfigured();

  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    return { error: error.message };
  }

  redirect("/dashboard");
}

export type ProfileActionState = {
  error?: string;
  success?: string;
};

export async function updateProfileAction(
  _prevState: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  if (!isSupabaseConfigured()) {
    return authNotConfigured();
  }

  const displayName = String(formData.get("displayName") ?? "").trim();

  if (!displayName) {
    return { error: "Display name is required." };
  }

  if (displayName.length > 80) {
    return { error: "Display name must be 80 characters or fewer." };
  }

  const supabase = await createClientOrNull();
  if (!supabase) return authNotConfigured();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in to update your profile." };
  }

  const { error } = await supabase
    .from("profiles")
    .update({ display_name: displayName })
    .eq("id", user.id);

  if (error) {
    return { error: error.message };
  }

  return { success: "Profile updated." };
}
