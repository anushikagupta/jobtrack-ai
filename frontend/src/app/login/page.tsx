import AuthShell from "@/components/auth/auth-shell";
import LoginForm from "@/components/auth/login-form";
import Link from "next/link";

export default function LoginPage() {
  return (
    <AuthShell
      description="Pick up where you left off and keep your next opportunity in view."
      eyebrow="Welcome back"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            className="font-semibold text-purpleblue-700 hover:text-purpleblue-900"
            href="/signup"
          >
            Sign up
          </Link>
        </>
      }
      title="Sign in to Jobtrack"
    >
      <LoginForm />
    </AuthShell>
  );
}
