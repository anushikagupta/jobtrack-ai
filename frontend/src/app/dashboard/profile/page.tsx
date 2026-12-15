import { ProfileLogoutButton } from "@/components/dashboard/profile-logout-button";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-5">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Profile</h1>
        <p className="mt-1 text-sm text-slate-500">
          Keep your job search details up to date.
        </p>
      </header>
      <section className="rounded-xl border border-[#e1e0f1] bg-white p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-medium text-slate-600">
            Full name
            <input
              className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-800 outline-none focus:border-[#8175d9] focus:ring-2 focus:ring-[#8175d9]/15"
              defaultValue="Alex Morgan"
            />
          </label>
          <label className="text-xs font-medium text-slate-600">
            Email address
            <input
              className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-800 outline-none focus:border-[#8175d9] focus:ring-2 focus:ring-[#8175d9]/15"
              defaultValue="alex@example.com"
              type="email"
            />
          </label>
          <label className="text-xs font-medium text-slate-600 sm:col-span-2">
            Target role
            <input
              className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-800 outline-none focus:border-[#8175d9] focus:ring-2 focus:ring-[#8175d9]/15"
              defaultValue="Full Stack Developer"
            />
          </label>
        </div>
        <button
          className="mt-5 rounded-lg bg-[#5549bb] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4438a8]"
          type="button"
        >
          Save changes
        </button>
      </section>
      <section className="mt-5 rounded-xl border border-red-100 bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Log out</h2>
            <p className="mt-1 text-sm text-slate-500">
              End your current session on this device.
            </p>
          </div>
          <ProfileLogoutButton />
        </div>
      </section>
    </div>
  );
}
