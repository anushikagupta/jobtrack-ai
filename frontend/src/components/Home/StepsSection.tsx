export const StepsSection = () => {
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
  return (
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
  );
};
