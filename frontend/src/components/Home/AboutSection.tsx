export const AboutSection = () => {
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
  return (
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
   )} 