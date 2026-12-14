import Link from "next/link";

export const GetStartedSection = () => {
  return (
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
  );
};
