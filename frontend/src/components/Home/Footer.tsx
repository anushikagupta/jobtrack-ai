import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link className="font-semibold text-white" href="/">
          JobTrack AI
        </Link>
        <p>Make your next move with confidence.</p>
        <div className="flex gap-4">
          <Link className="transition hover:text-white" href="/login">
            Log in
          </Link>
          <Link className="transition hover:text-white" href="/signup">
            Sign up
          </Link>
        </div>
      </div>
    </footer>
  );
};
