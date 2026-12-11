import { BrandLogo } from "@/components/ui/brandLogo";
import Link from "next/link";

const challenges = [
  {
    icon: "01",
    title: "Applications everywhere",
    description:
      "Portals, emails, and spreadsheets make it hard to see the full picture.",
    tone: "border-rose-100 bg-rose-50 text-rose-700",
  },
  {
    icon: "02",
    title: "Follow-ups fall through",
    description:
      "Keep track of who to contact and when, without another reminder app.",
    tone: "border-amber-100 bg-amber-50 text-amber-800",
  },
  {
    icon: "03",
    title: "No feedback loop",
    description:
      "Understand how your experience lines up before you send an application.",
    tone: "border-indigo-100 bg-indigo-50 text-indigo-700",
  },
];

const features = [
  {
    icon: "↗",
    title: "A Kanban board that keeps up",
    description:
      "Move each role from saved to applied, interview, and offer in one clear view.",
    tone: "bg-sky-50 text-sky-700",
  },
  {
    icon: "✦",
    title: "Know your match before you apply",
    description:
      "Compare your resume with a job description and spot your strongest skills.",
    tone: "bg-violet-50 text-violet-700",
  },
  {
    icon: "Aa",
    title: "Cover letters, made personal",
    description:
      "Start with a tailored draft that reflects the role and your experience.",
    tone: "bg-fuchsia-50 text-fuchsia-700",
  },
  {
    icon: "⌁",
    title: "Progress you can actually see",
    description:
      "Get a useful overview of your activity, response rates, and next steps.",
    tone: "bg-emerald-50 text-emerald-700",
  },
];

const steps = [
  {
    number: "01",
    title: "Add your resume",
    description: "Bring your experience into one organized workspace.",
  },
  {
    number: "02",
    title: "Save a job",
    description: "Paste a job description and keep every detail close by.",
  },
  {
    number: "03",
    title: "Make your next move",
    description:
      "Review your match, prepare your application, and follow up on time.",
  },
];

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

export default function Home() {
  return (
    <main className="flex-1 bg-white font-sans text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8"
        >
          <Link className="inline-flex items-center gap-2.5" href="/">
          <BrandLogo/>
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
              Track every application, stay on top of follow-ups, and see how
              well you match before you apply.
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

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-purpleblue-700">
            The search is hard enough
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Job hunting shouldn&apos;t feel like another full-time job.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {" "}
          {challenges.map((challenge) => (
            <article
              className={`rounded-2xl border p-5 sm:p-6 ${challenge.tone}`}
              key={challenge.title}
            >
              <span className="text-xs font-bold tracking-widest opacity-60">
                {challenge.icon}
              </span>
              <h3 className="mt-4 text-base font-semibold">
                {challenge.title}
              </h3>
              <p className="mt-2 text-sm leading-6 opacity-80">
                {challenge.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50/80" id="features">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-purpleblue-700">
              Everything in one place
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              A calmer way to make your next move.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
              Less time keeping track. More time finding the right opportunity.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <article
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                key={feature.title}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-11 w-11 place-items-center rounded-xl text-lg font-bold ${feature.tone}`}
                >
                  {feature.icon}
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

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
              Compare the skills in your resume with a job description. Know
              where you shine and what you can strengthen before you apply.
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

      <section
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20"
        id="how-it-works"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-purpleblue-700">
            Simple by design
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Three steps to a more focused search.
          </h2>
        </div>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <li className="text-center" key={step.number}>
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-purpleblue-100 text-sm font-bold text-purpleblue-800">
                {step.number}
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-purpleblue-700 px-5 py-12 text-center text-white sm:px-8 sm:py-14">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Your next opportunity starts here.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-purpleblue-100 sm:text-base">
          Bring your applications together and make every next step count.
        </p>
        <Link
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-purpleblue-800 transition hover:bg-purpleblue-50"
          href="/signup"
        >
          Get started free
        </Link>
      </section>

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
    </main>
  );
}
