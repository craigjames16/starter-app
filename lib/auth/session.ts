import type { User } from "@supabase/supabase-js";

import { createClientOrNull } from "@/lib/supabase/server";
import type { Profile } from "@/types/supabase";

export async function getUser(): Promise<User | null> {
  const supabase = await createClientOrNull();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
}

export async function getProfile(userId: string): Promise<Profile | null> {
  const supabase = await createClientOrNull();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function getSessionContext() {
  const user = await getUser();
  if (!user) {
    return { user: null, profile: null };
  }

  const profile = await getProfile(user.id);
  return { user, profile };
}
