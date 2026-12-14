import Link from "next/link";

export const Testimonial = () => {
  return (
    <section className="bg-purpleblue-950 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-purpleblue-200">
            A better fit starts with a clearer picture
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            See your match in seconds.
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/70 sm:text-base">
            Compare the skills in your resume with a job description. Know where
            you shine and what you can strengthen before you apply.
          </p>
          <Link
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-purpleblue-900 transition hover:bg-purpleblue-50"
            href="/signup"
          >
            Try it for free{" "}
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </Link>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white p-5 text-slate-900 shadow-2xl shadow-black/15 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full border-[6px] border-emerald-500 text-center">
              <span>
                <span className="block text-2xl font-bold tracking-tight">
                  82%
                </span>
                <span className="text-[10px] font-medium text-slate-500">
                  match
                </span>
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">Product Engineer</p>
              <p className="mt-1 text-xs text-slate-500">
                Your skills compared with the role
              </p>
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-medium text-slate-500">
                  Your strengths
                </p>
                <div className="flex flex-wrap gap-2">
                  {["React", "Node.js", "MongoDB"].map((skill) => (
                    <span
                      className="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-800"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-3">
                <p className="mb-2 text-[11px] font-medium text-slate-500">
                  Skills to highlight
                </p>
                <div className="flex flex-wrap gap-2">
                  {["TypeScript", "Docker"].map((skill) => (
                    <span
                      className="rounded-md bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
