"use client";

import { useActionState } from "react";

import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  updateProfileAction,
  type ProfileActionState,
} from "@/lib/auth/actions";

const initialState: ProfileActionState = {};

export function ProfileSettingsForm({
  defaultDisplayName,
}: {
  defaultDisplayName: string;
}) {
  const [state, formAction, pending] = useActionState(
    updateProfileAction,
    initialState,
  );

  return (
    <form action={formAction} className="max-w-lg space-y-4">
      <FormMessage error={state.error} success={state.success} />
      <div className="space-y-2">
        <label htmlFor="displayName" className="text-sm font-medium">
          Display name
        </label>
        <Input
          id="displayName"
          name="displayName"
          defaultValue={defaultDisplayName}
          autoComplete="name"
          required
        />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}
