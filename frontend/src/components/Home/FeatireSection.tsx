export const FeatureSection =()=>{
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
    return <section className="bg-slate-50/80" id="features">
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
}