import { redirect } from "next/navigation";

import { getProfile, getUser } from "@/lib/auth/session";
import { isAdminRole } from "@/lib/permissions/roles";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function requireUser() {
  if (!isSupabaseConfigured()) {
    redirect("/login?error=supabase_not_configured");
  }

  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  const profile = await getProfile(user.id);

  if (!isAdminRole(profile?.role)) {
    redirect("/dashboard?error=admin_required");
  }

  return { user, profile: profile! };
}

export async function redirectIfAuthenticated(redirectTo = "/dashboard") {
  if (!isSupabaseConfigured()) {
    return;
  }

  const user = await getUser();
  if (user) {
    redirect(redirectTo);
  }
}
