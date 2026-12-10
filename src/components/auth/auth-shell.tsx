import Link from "next/link";
import { BrandLogo } from "../ui/brandLogo";

type AuthShellProps = {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  footer: React.ReactNode;
};



export default function AuthShell({
  children,
  eyebrow,
  title,
  description,
  footer,
}: AuthShellProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f0efff] px-5 py-10 font-sans text-slate-900">
      <div
        aria-hidden="true"
        className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-purpleblue-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-indigo-200/50 blur-3xl"
      />

      <section
        aria-labelledby="auth-title"
        className="relative w-full max-w-md rounded-3xl border border-white/80 bg-white p-7 shadow-xl shadow-purpleblue-950/10 sm:p-9"
      >
        <Link
          aria-label="JobTrack AI home"
          className="mx-auto flex w-fit items-center gap-2.5"
          href="/"
        >
        <BrandLogo/>
          <span className="text-base font-bold tracking-tight text-slate-900">
            JobTrack <span className="text-purpleblue-700">AI</span>
          </span>
        </Link>

        <div className="mb-7 mt-7 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-purpleblue-700">
            {eyebrow}
          </p>
          <h1
            className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
            id="auth-title"
          >
            {title}
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
            {description}
          </p>
        </div>

        {children}

        <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
          {footer}
        </div>
      </section>
    </main>
  );
}
