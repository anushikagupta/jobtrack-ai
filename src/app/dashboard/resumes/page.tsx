export default function ResumesPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <header className="mb-5 flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Resumes</h1>
        <label className="cursor-pointer rounded-lg bg-[#5549bb] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#4438a8] sm:text-sm">
          Upload PDF
          <input accept="application/pdf" className="sr-only" type="file" />
        </label>
      </header>
      <div className="rounded-xl border-2 border-dashed border-[#aaa2ee] bg-white px-4 py-8 text-center text-sm text-purpleblue-700 transition hover:bg-purpleblue-50/50">
        Drag and drop your resume here
        <span className="mt-1 block text-xs text-slate-500">
          or choose Upload PDF to browse your files
        </span>
      </div>
      <ul className="mt-3 space-y-2">
        {[
          { name: "MERN_Resume_2026.pdf", primary: true },
          { name: "Fullstack_v2.pdf", primary: false },
        ].map((resume) => (
          <li
            className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#e1e0f1] bg-white px-3 py-2.5"
            key={resume.name}
          >
            <span className="truncate text-sm font-medium">{resume.name}</span>
            {resume.primary ? (
              <span className="shrink-0 rounded-md bg-purpleblue-50 px-2 py-1 text-[11px] font-medium text-purpleblue-700">
                Primary
              </span>
            ) : (
              <div className="flex shrink-0 gap-2 text-[11px] text-slate-500">
                <button className="hover:text-purpleblue-700" type="button">
                  Make primary
                </button>
                <span aria-hidden="true">|</span>
                <button className="hover:text-rose-700" type="button">
                  Delete
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
