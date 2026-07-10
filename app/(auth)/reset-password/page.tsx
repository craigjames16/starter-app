import { AuthShell } from "@/components/layout/auth-shell";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { requireUser } from "@/lib/auth/guards";

export const metadata = {
  title: "Choose new password",
};

export default async function ResetPasswordPage() {
  await requireUser();
  return (
    <AuthShell
      title="Choose a new password"
      description="Enter a new password for your account."
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
