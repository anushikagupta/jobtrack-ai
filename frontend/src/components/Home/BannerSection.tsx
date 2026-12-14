import Link from "next/link";
function ProductPreview() {
  return (
    <div
      aria-label="Preview of the JobTrack application board"
      className="relative mx-auto w-full max-w-xl rounded-[1.75rem] border border-white bg-white p-3 shadow-2xl shadow-purpleblue-950/10 sm:p-5"
      role="img"
    >
      <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Your job search
          </p>
          <p className="mt-1 text-xs text-slate-500">
            A little progress adds up
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          On track
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 pt-4 sm:gap-3">
        <div className="min-w-0 rounded-xl bg-slate-50 p-2 sm:p-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-slate-500 sm:text-xs">
            Applied <span className="text-slate-400">03</span>
          </p>
          <div className="space-y-2">
            <div className="rounded-lg border border-slate-100 bg-white p-2">
              <p className="truncate text-[11px] font-semibold text-slate-800 sm:text-xs">
                Zoho
              </p>
              <p className="mt-1 truncate text-[10px] text-slate-500 sm:text-[11px]">
                Frontend Engineer
              </p>
            </div>
            <div className="hidden rounded-lg border border-slate-100 bg-white p-2 sm:block">
              <p className="truncate text-[11px] font-semibold text-slate-800">
                Razorpay
              </p>
              <p className="mt-1 truncate text-[10px] text-slate-500">
                Product Designer
              </p>
            </div>
          </div>
        </div>
        <div className="min-w-0 rounded-xl bg-amber-50 p-2 sm:p-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-amber-800 sm:text-xs">
            Interview <span className="text-amber-700/60">02</span>
          </p>
          <div className="rounded-lg border border-amber-100 bg-white p-2">
            <p className="truncate text-[11px] font-semibold text-slate-800 sm:text-xs">
              Freshworks
            </p>
            <p className="mt-1 text-[10px] font-medium text-emerald-700 sm:text-[11px]">
              82% match
            </p>
          </div>
        </div>
        <div className="min-w-0 rounded-xl bg-emerald-50 p-2 sm:p-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-emerald-800 sm:text-xs">
            Offer <span className="text-emerald-700/60">01</span>
          </p>
          <div className="rounded-lg border border-emerald-100 bg-white p-2">
            <p className="truncate text-[11px] font-semibold text-slate-800 sm:text-xs">
              Startup X
            </p>
            <p className="mt-1 text-[10px] font-medium text-emerald-700 sm:text-[11px]">
              91% match
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl bg-purpleblue-50 p-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[3px] border-emerald-500 text-xs font-bold text-slate-800">
          82%
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate-800">
            Strong match for Product Engineer
          </p>
          <p className="mt-1 truncate text-[10px] text-slate-500">
            React · Node.js · MongoDB
          </p>
        </div>
        <span className="ml-auto hidden rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-purpleblue-700 sm:block">
          View insights
        </span>
      </div>

      <div
        aria-hidden="true"
        className="absolute -bottom-5 -right-3 hidden rounded-2xl border border-white bg-white px-4 py-3 shadow-xl shadow-purpleblue-950/10 sm:block"
      >
        <p className="text-[10px] text-slate-500">Next up</p>
        <p className="mt-1 text-xs font-semibold text-slate-800">
          Follow up with Freshworks
        </p>
      </div>
    </div>
  );
}
export const BannerSection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#f0efff]">
      <div
        aria-hidden="true"
        className="absolute -right-48 -top-56 -z-10 h-[34rem] w-[34rem] rounded-full bg-purpleblue-200/50 blur-3xl"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:py-24">
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-purpleblue-200 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-purpleblue-800">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-purpleblue-500"
            />
            Your AI-powered job search companion
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.55rem]">
            Your next opportunity,{" "}
            <span className="text-purpleblue-700">without the chaos.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mx-0">
            Track every application, stay on top of follow-ups, and see how well
            you match before you apply.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-purpleblue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purpleblue-600/20 transition hover:-translate-y-0.5 hover:bg-purpleblue-700"
              href="/signup"
            >
              Get started free <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-purpleblue-200 bg-white/80 px-6 py-3 text-sm font-semibold text-purpleblue-800 transition hover:border-purpleblue-400 hover:bg-white"
              href="#how-it-works"
            >
              See how it works
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="text-emerald-600">
                ✓
              </span>
              Free to get started
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="text-emerald-600">
                ✓
              </span>
              Your search, all in one place
            </span>
          </div>
        </div>

        <ProductPreview />
      </div>
    </section>
  );
};
