import Link from "next/link";
import { BrandLogo } from "../ui/brandLogo";

export const HeaderSection = () => {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link className="inline-flex items-center gap-2.5" href="/">
          <BrandLogo />
          <span className="text-base font-bold tracking-tight">
            JobTrack <span className="text-purpleblue-700">AI</span>
          </span>
        </Link>
        <div className="flex items-center gap-5 sm:gap-8">
          <Link
            className="hidden text-sm font-medium text-slate-600 transition hover:text-purpleblue-700 sm:inline"
            href="#features"
          >
            Features
          </Link>
          <Link
            className="text-sm font-medium text-slate-600 transition hover:text-purpleblue-700"
            href="/login"
          >
            Log in
          </Link>
          <Link
            className="rounded-xl bg-purpleblue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-purpleblue-600/20 transition hover:-translate-y-0.5 hover:bg-purpleblue-700"
            href="/signup"
          >
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
};
