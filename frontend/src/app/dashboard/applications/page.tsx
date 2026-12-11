"use client";

import Link from "next/link";
import { useDashboardData } from "@/components/dashboard/dashboard-data";

const statusStyles: Record<string, string> = {
  Wishlist: "bg-stone-100 text-stone-700",
  Applied: "bg-sky-50 text-sky-800",
  Interview: "bg-amber-50 text-amber-900",
  Rejected: "bg-rose-50 text-rose-800",
  Offer: "bg-emerald-50 text-emerald-800",
};

export default function ApplicationsPage() {
  const { applications } = useDashboardData();

  return (
    <div className="mx-auto max-w-7xl">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Your job search
          </p>
          <h1 className="mt-0.5 text-xl font-semibold tracking-tight sm:text-2xl">
            Applications
          </h1>
        </div>
        <label className="sr-only" htmlFor="application-search">
          Search company or role
        </label>
        <input
          className="min-h-10 w-full max-w-64 rounded-lg border border-[#deddec] bg-white px-3 text-sm outline-none placeholder:text-slate-400 focus:border-[#8175d9] focus:ring-2 focus:ring-[#8175d9]/15"
          id="application-search"
          placeholder="Search company or role"
          type="search"
        />
      </header>
      <div className="overflow-x-auto rounded-xl border border-[#e1e0f1] bg-white">
        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-medium text-slate-500">
              {["Company", "Role", "Status", "Source", "Match"].map((heading) => (
                <th className="px-4 py-3" key={heading} scope="col">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr
                className="border-b border-slate-100 last:border-0"
                key={application.id}
              >
                <td className="px-4 py-3 font-medium">
                  <Link
                    className="hover:text-purpleblue-700"
                    href={`/dashboard/applications/${application.id}`}
                  >
                    {application.company}
                  </Link>
                </td>
                <td className="px-4 py-3 text-slate-600">{application.role}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-md px-2 py-1 text-[11px] font-medium ${statusStyles[application.status]}`}
                  >
                    {application.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">{application.source}</td>
                <td className="px-4 py-3">
                  {application.analysis ? (
                    <span className="rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-800">
                      {application.analysis.score}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">Not analyzed</span>
                  )}
                </td>
              </tr>
            ))}
            {!applications.length && (
              <tr>
                <td
                  className="px-4 py-10 text-center text-sm text-slate-500"
                  colSpan={5}
                >
                  No applications yet. Add a job from the dashboard.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="border-t border-slate-100 py-3 text-center text-xs text-slate-400">
          Showing {applications.length} applications
        </div>
      </div>
    </div>
  );
}
