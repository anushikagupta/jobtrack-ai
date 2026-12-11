import AuthShell from "@/components/auth/auth-shell";
import SignupForm from "@/components/auth/signup-form";
import Link from "next/link";

export default function SignupPage() {
  return (
    <AuthShell
      description="Build a calmer, more organized job search from the very first application."
      eyebrow="Get started"
      footer={
        <>
          Already have an account?{" "}
          <Link
            className="font-semibold text-purpleblue-700 hover:text-purpleblue-900"
            href="/login"
          >
            Sign in
          </Link>
        </>
      }
      title="Create your account"
    >
      <SignupForm />
    </AuthShell>
  );
}
