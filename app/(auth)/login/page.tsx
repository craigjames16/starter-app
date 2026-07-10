import { AuthShell } from "@/components/layout/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { FormMessage } from "@/components/auth/form-message";
import { redirectIfAuthenticated } from "@/lib/auth/guards";

export const metadata = {
  title: "Sign in",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  await redirectIfAuthenticated();
  const params = await searchParams;
  const errorMessage =
    params.error === "supabase_not_configured"
      ? "Supabase is not configured. See docs/setup/03-supabase-setup.md."
      : params.error
        ? decodeURIComponent(params.error)
        : undefined;

  return (
    <AuthShell title="Sign in" description="Access your account and app dashboard.">
      {errorMessage ? <FormMessage error={errorMessage} /> : null}
      <LoginForm />
    </AuthShell>
  );
}
