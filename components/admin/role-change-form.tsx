"use client";

import { useActionState } from "react";

import {
  updateUserRoleAction,
  type RoleChangeActionState,
} from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";
import type { AppRole } from "@/types/supabase";

const initialState: RoleChangeActionState = {};

export function RoleChangeForm({
  userId,
  currentRole,
}: {
  userId: string;
  currentRole: AppRole;
}) {
  const [state, formAction, pending] = useActionState(
    updateUserRoleAction,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-3">
      <input type="hidden" name="userId" value={userId} />
      <div className="flex flex-wrap items-end gap-3">
        <label className="space-y-1 text-sm">
          <span className="text-zinc-600 dark:text-zinc-400">Role</span>
          <select
            name="role"
            defaultValue={currentRole}
            className="block h-10 rounded-md border border-zinc-200 bg-white px-3 text-sm dark:border-zinc-700 dark:bg-zinc-950"
          >
            <option value="user">user</option>
            <option value="admin">admin</option>
          </select>
        </label>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Update role"}
        </Button>
      </div>
      {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      {state.success ? (
        <p className="text-sm text-emerald-700 dark:text-emerald-400">
          {state.success}
        </p>
      ) : null}
    </form>
  );
}
