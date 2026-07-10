import { AuthShell } from "@/components/layout/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { redirectIfAuthenticated } from "@/lib/auth/guards";

export const metadata = {
  title: "Forgot password",
};

export default async function ForgotPasswordPage() {
  await redirectIfAuthenticated();
  return (
    <AuthShell
      title="Reset password"
      description="We will email you a link to choose a new password."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
