"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { AddJobDialog } from "@/components/dashboard/add-job-dialog";
import { useDashboardData } from "@/components/dashboard/dashboard-data";

function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-[#e1e0f1] bg-white p-3 sm:p-4 ${className}`}
    >
      {children}
    </section>
  );
}

export default function DashboardPage() {
  const { applications } = useDashboardData();
  const analyses = applications.filter((application) => application.analysis);
  const averageScore = analyses.length
    ? Math.round(
        analyses.reduce(
          (total, application) =>
            total + (application.analysis?.score ?? 0),
          0,
        ) / analyses.length,
      )
    : 0;
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  const thisWeekCount = applications.filter(
    (application) => new Date(`${application.appliedDate}T00:00:00`) >= startOfWeek,
  ).length;
  const submittedApplications = applications.filter(
    (application) => application.status !== "Wishlist",
  );
  const respondedCount = submittedApplications.filter((application) =>
    ["Interview", "Offer", "Rejected"].includes(application.status),
  ).length;
  const responseRate = submittedApplications.length
    ? Math.round((respondedCount / submittedApplications.length) * 100)
    : 0;
  const statuses = [
    "Wishlist",
    "Applied",
    "Interview",
    "Offer",
    "Rejected",
  ] as const;
  const statusColors: Record<(typeof statuses)[number], string> = {
    Wishlist: "#a8a29e",
    Applied: "#3989e8",
    Interview: "#f5a623",
    Offer: "#70b94a",
    Rejected: "#e34d4d",
  };
  let chartOffset = 0;
  const chartStops = statuses.map((status) => {
    const start = chartOffset;
    chartOffset += applications.length
      ? (applications.filter((application) => application.status === status)
          .length /
          applications.length) *
        100
      : 0;
    return `${statusColors[status]} ${start}% ${chartOffset}%`;
  });
  const statusChartStyle = applications.length
    ? `conic-gradient(${chartStops.join(", ")})`
    : "#efedfb";
  const metrics = [
    { value: applications.length, label: "Total applications" },
    { value: thisWeekCount, label: "This week" },
    {
      value: applications.filter((application) => application.status === "Interview")
        .length,
      label: "Interviews",
    },
    { value: `${responseRate}%`, label: "Response rate" },
  ];
  const missingSkillCounts = new Map<string, number>();
  analyses.forEach((application) => {
    application.analysis?.missingSkills.forEach((skill) => {
      missingSkillCounts.set(skill, (missingSkillCounts.get(skill) ?? 0) + 1);
    });
  });
  const topMissingSkills = [...missingSkillCounts.entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, 3);
  const followUps = applications
    .filter((application) => application.followUpDate)
    .slice(0, 3);
  const recentApplications = applications.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl">
      <header className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">Your job search</p>
          <h1 className="mt-0.5 text-xl font-semibold tracking-tight sm:text-2xl">
            Dashboard
          </h1>
        </div>
        <AddJobDialog />
      </header>

      <section
        aria-label="Application statistics"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3"
      >
        {metrics.map((metric) => (
          <Panel className="p-3 sm:p-4" key={metric.label}>
            <p className="text-2xl font-semibold tracking-tight text-[#171a38]">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-slate-500">{metric.label}</p>
          </Panel>
        ))}
      </section>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <Panel>
          <h2 className="text-xs font-medium text-slate-500">
            Application status
          </h2>
          <div className="mt-3 flex items-center gap-4">
            <div
              aria-label={`Application status breakdown for ${applications.length} jobs`}
              className="h-[88px] w-[88px] shrink-0 rounded-full"
              role="img"
              style={{
                background: statusChartStyle,
              }}
            />
            <ul className="space-y-1 text-xs text-slate-600">
              {statuses.map((status) => (
                <li className="flex items-center gap-2" key={status}>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: statusColors[status] }}
                  />
                  <span className="font-medium text-slate-800">{status}</span>
                  <span>
                    {
                      applications.filter(
                        (application) => application.status === status,
                      ).length
                    }
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>

        <Panel>
          <h2 className="text-xs font-medium text-slate-500">
            Applications per week
          </h2>
          <div
            aria-label="Weekly application activity"
            className="mt-3 flex h-[88px] items-end gap-2"
            role="img"
          >
            {[30, 52, 39, 78, Math.min(100, Math.max(16, thisWeekCount * 18))].map(
              (height, index) => (
                <div
                  className={`flex-1 rounded-t-sm ${
                    index === 4 ? "bg-[#5549bb]" : "bg-[#8c82dc]"
                  }`}
                  key={index}
                  style={{ height: `${height}%` }}
                />
              ),
            )}
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-slate-400">
            <span>4 weeks ago</span>
            <span>This week</span>
          </div>
        </Panel>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <Panel className="min-h-36">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-medium text-slate-500">Follow-ups due</h2>
            <Link
              className="text-[11px] font-medium text-purpleblue-700 hover:underline"
              href="/dashboard/applications"
            >
              View applications
            </Link>
          </div>
          {followUps.length ? (
            <ul className="mt-3 space-y-2.5 text-sm">
              {followUps.map((application) => (
                <li
                  className="flex items-center justify-between gap-3"
                  key={application.id}
                >
                  <Link
                    className="font-medium hover:text-purpleblue-700"
                    href={`/dashboard/applications/${application.id}`}
                  >
                    {application.company}
                  </Link>
                  <span className="rounded-md bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-800">
                    {application.followUpDate}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-xs text-slate-500">
              No follow-ups scheduled. Add one from a job&apos;s details.
            </p>
          )}
        </Panel>

        <Panel className="min-h-36">
          <h2 className="text-xs font-medium text-slate-500">
            Top missing skills
          </h2>
          {topMissingSkills.length ? (
            <ul className="mt-3 space-y-2">
              {topMissingSkills.map(([skill, count]) => (
                <li key={skill}>
                  <p className="mb-1 flex justify-between text-xs font-medium">
                    <span>{skill}</span>
                    <span className="text-slate-400">
                      {count} {count === 1 ? "job" : "jobs"}
                    </span>
                  </p>
                  <div className="h-2 overflow-hidden rounded-full bg-[#efedfb]">
                    <div
                      className="h-full rounded-full bg-[#8478df]"
                      style={{
                        width: `${Math.max(14, (count / analyses.length) * 100)}%`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-xs text-slate-500">
              Analyze a job to see skills to strengthen.
            </p>
          )}
        </Panel>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <Panel>
          <h2 className="text-xs font-medium text-slate-500">
            Recent applications
          </h2>
          <ul className="mt-3 space-y-2">
            {recentApplications.map((application) => (
              <li
                className="flex items-center gap-2 text-sm"
                key={application.id}
              >
                <Link
                  className="font-medium hover:text-purpleblue-700"
                  href={`/dashboard/applications/${application.id}`}
                >
                  {application.company}
                </Link>
                <span className="rounded-md bg-sky-50 px-2 py-1 text-[11px] font-medium text-sky-800">
                  {application.status}
                </span>
                <span className="ml-auto text-xs text-slate-500">
                  {application.role}
                </span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xs font-medium text-slate-500">
                AI analysis summary
              </h2>
              <p className="mt-1 text-2xl font-semibold tracking-tight">
                {averageScore}%
                <span className="ml-2 text-xs font-normal text-slate-500">
                  average match · {analyses.length} analyzed
                </span>
              </p>
            </div>
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-4 border-emerald-500 text-sm font-semibold">
              {averageScore}%
            </div>
          </div>
          {analyses.length ? (
            <ul className="mt-3 divide-y divide-slate-100">
              {analyses.slice(0, 4).map((application) => (
                <li
                  className="flex items-center justify-between gap-3 py-2 text-xs"
                  key={application.id}
                >
                  <Link
                    className="font-medium hover:text-purpleblue-700"
                    href={`/dashboard/applications/${application.id}`}
                  >
                    {application.company}
                    <span className="ml-1 font-normal text-slate-500">
                      {application.role}
                    </span>
                  </Link>
                  <span className="rounded-md bg-emerald-50 px-2 py-1 font-medium text-emerald-800">
                    {application.analysis?.score}%
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-xs text-slate-500">
              Run an analysis from any application to see the summary here.
            </p>
          )}
        </Panel>
      </div>
    </div>
  );
}
