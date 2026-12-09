import Link from "next/link";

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
    <main className="min-h-screen bg-[#f7f8fc] font-sans text-slate-900 lg:grid lg:grid-cols-2">
      <aside className="relative hidden min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-purpleblue-950 to-purpleblue-800 px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-32 h-96 w-96 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 -left-40 h-[34rem] w-[34rem] rounded-full border border-white/10"
        />

        <Link
          className="relative z-10 inline-flex w-fit items-center gap-3 text-lg font-bold tracking-tight"
          href="/login"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
            <span className="h-4 w-4 rounded-md bg-gradient-to-br from-purpleblue-200 to-white" />
          </span>
          Jobtrack
        </Link>

        <div className="relative z-10 max-w-xl py-12">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-purpleblue-200">
            Make your next move
          </p>
          <h1 className="max-w-lg text-5xl font-semibold leading-[1.12] tracking-tight xl:text-6xl">
            A clearer path to your next opportunity.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-white/70">
            Keep every application organized, stay on top of follow-ups, and
            make room for the work that moves your career forward.
          </p>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl shadow-black/10 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Your search, in focus</p>
                <p className="mt-1 text-xs text-white/55">
                  A little progress adds up
                </p>
              </div>
              <span className="rounded-full bg-green-400/15 px-3 py-1 text-xs font-medium text-green-200">
                On track
              </span>
            </div>
            <div className="mt-6 flex h-20 items-end gap-2" aria-hidden="true">
              <span className="h-8 flex-1 rounded-t-md bg-white/20" />
              <span className="h-12 flex-1 rounded-t-md bg-white/25" />
              <span className="h-10 flex-1 rounded-t-md bg-white/30" />
              <span className="h-16 flex-1 rounded-t-md bg-purpleblue-300" />
              <span className="h-14 flex-1 rounded-t-md bg-purpleblue-200" />
              <span className="h-20 flex-1 rounded-t-md bg-white" />
              <span className="h-16 flex-1 rounded-t-md bg-white/70" />
            </div>
            <div className="mt-3 flex justify-between text-[11px] text-white/45">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-white/45">
          A more thoughtful way to manage your job search.
        </p>
      </aside>

      <section className="flex min-h-screen flex-col items-center justify-center px-5 py-8 sm:px-8 lg:px-12">
        <div className="mb-8 flex w-full max-w-md items-center justify-between lg:hidden">
          <Link className="inline-flex items-center gap-2.5 font-bold" href="/login">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-purpleblue-600">
              <span className="h-3.5 w-3.5 rounded bg-white" />
            </span>
            Jobtrack
          </Link>
          <span className="text-xs font-medium text-slate-500">
            Career, in motion
          </span>
        </div>

        <div className="w-full max-w-md">
          <div className="mb-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-purpleblue-700">
              {eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {description}
            </p>
          </div>
          {children}
          <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>
        </div>
      </section>
    </main>
  );
}
