import { AuthShell } from "@/components/layout/auth-shell";
import { SignUpForm } from "@/components/auth/signup-form";
import { redirectIfAuthenticated } from "@/lib/auth/guards";

export const metadata = {
  title: "Sign up",
};

export default async function SignUpPage() {
  await redirectIfAuthenticated();
  return (
    <AuthShell title="Create account" description="Start building on the SaaS skeleton.">
      <SignUpForm />
    </AuthShell>
  );
}
