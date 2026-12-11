"use client";

import Link from "next/link";
import { useState } from "react";
import {
  useDashboardData,
  type ApplicationStatus,
  type JobApplication,
} from "@/components/dashboard/dashboard-data";
import { AddJobDialog } from "@/components/dashboard/add-job-dialog";

const columns: {
  name: ApplicationStatus;
  tone: string;
  accent: string;
}[] = [
  { name: "Wishlist", tone: "bg-stone-100", accent: "border-stone-400" },
  { name: "Applied", tone: "bg-sky-50", accent: "border-sky-500" },
  { name: "Interview", tone: "bg-amber-50", accent: "border-amber-500" },
  { name: "Offer", tone: "bg-emerald-50", accent: "border-emerald-500" },
  { name: "Rejected", tone: "bg-rose-50", accent: "border-rose-500" },
];

function getMatchTone(score: number) {
  if (score >= 70) return "bg-emerald-50 text-emerald-800";
  if (score >= 40) return "bg-amber-50 text-amber-900";
  return "bg-rose-50 text-rose-800";
}

function formatCardDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export default function BoardPage() {
  const { applications, isReady, updateStatus } = useDashboardData();
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingApplication, setEditingApplication] =
    useState<JobApplication | null>(null);
  const [deleteCandidate, setDeleteCandidate] =
    useState<JobApplication | null>(null);
  const sources = [...new Set(applications.map((application) => application.source))]
    .filter(Boolean)
    .sort();
  const currentDate = new Date();
  const today = `${currentDate.getFullYear()}-${String(
    currentDate.getMonth() + 1,
  ).padStart(2, "0")}-${String(currentDate.getDate()).padStart(2, "0")}`;
  const displayedApplications = applications;

  function handleDrop(status: ApplicationStatus) {
    if (draggedId) updateStatus(draggedId, status);
    setDraggedId(null);
  }

  function closeDeleteConfirmation() {
    setDeleteCandidate(null);
  }

  return (
    <div className="mx-auto max-w-[1600px]">
      <header className="mb-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">Your pipeline</p>
          <h1 className="mt-0.5 text-xl font-semibold tracking-tight sm:text-2xl">
            Board
          </h1>
        </div>
        <AddJobDialog />
      </header>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="sr-only" htmlFor="board-search">
          Search company or role
        </label>
        <input
          className="min-h-9 min-w-48 flex-1 rounded-lg border border-[#deddec] bg-white px-3 text-xs outline-none placeholder:text-slate-400 focus:border-[#8175d9] focus:ring-2 focus:ring-[#8175d9]/15 sm:max-w-72"
          id="board-search"
          placeholder="Search company or role"
          type="search"
        />
        <label className="sr-only" htmlFor="board-source-filter">
          Filter by source
        </label>
        <select
          className="min-h-9 rounded-lg border border-[#deddec] bg-white px-3 text-xs text-slate-700 outline-none focus:border-[#8175d9] focus:ring-2 focus:ring-[#8175d9]/15"
          id="board-source-filter"
        >
          <option value="">All sources</option>
          {sources.map((source) => (
            <option key={source} value={source}>
              {source}
            </option>
          ))}
        </select>
        <p className="ml-auto hidden text-xs text-slate-500 lg:block">
          Drag cards between columns to update status
        </p>
      </div>
      {!isReady && (
        <p className="mb-3 text-xs text-slate-500" role="status">
          Loading your saved applications…
        </p>
      )}

      <div
        aria-label="Job application Kanban board"
        className="flex items-stretch gap-3 overflow-x-auto pb-4"
      >
        {columns.map((column) => {
          const columnApplications = displayedApplications.filter(
            (application) => application.status === column.name,
          );

          return (
            <section
              aria-label={`${column.name}, ${columnApplications.length} applications`}
              className={`min-h-[480px] w-[250px] shrink-0 rounded-xl p-3 sm:w-[270px] ${column.tone}`}
              key={column.name}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => handleDrop(column.name)}
            >
              <header className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold">
                  {column.name}
                  <span className="ml-1.5 text-xs font-medium text-slate-500">
                    {columnApplications.length}
                  </span>
                </h2>
                <AddJobDialog
                  initialStatus={column.name}
                  variant="column"
                />
              </header>
              <ul className="space-y-2.5">
                {columnApplications.map((application: JobApplication) => (
                  <li
                    className={`relative ${draggedId === application.id ? "opacity-50" : ""}`}
                    draggable
                    key={application.id}
                    onDragEnd={() => setDraggedId(null)}
                    onDragStart={(event) => {
                      event.dataTransfer.effectAllowed = "move";
                      event.dataTransfer.setData("text/plain", application.id);
                      setDraggedId(application.id);
                    }}
                  >
                    <article
                      className={`relative rounded-lg border border-white/80 border-l-[3px] ${column.accent} bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
                    >
                      <Link
                        className="block rounded-lg px-3 py-3 pr-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5549bb]"
                        draggable={false}
                        href={`/dashboard/applications/${application.id}`}
                      >
                        <span className="block truncate text-sm font-medium">
                          {application.company}
                        </span>
                        <span className="mt-1.5 flex items-center justify-between gap-2 text-xs text-slate-600">
                          <span className="truncate">{application.role}</span>
                          {application.analysis && (
                            <span
                              className={`shrink-0 rounded px-1.5 py-0.5 text-[11px] font-medium ${getMatchTone(application.analysis.score)}`}
                            >
                              {application.analysis.score}%
                            </span>
                          )}
                        </span>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500">
                          {application.location && (
                            <span>{application.location}</span>
                          )}
                          {application.appliedDate && (
                            <span>
                              Applied {formatCardDate(application.appliedDate)}
                            </span>
                          )}
                          {application.source && (
                            <span className="rounded bg-slate-100 px-1.5 py-0.5">
                              {application.source}
                            </span>
                          )}
                        </div>
                        {application.followUpDate &&
                          application.followUpDate <= today && (
                            <span className="mt-2 inline-flex rounded-md bg-amber-50 px-2 py-1 text-[10px] font-medium text-amber-900">
                              Follow-up{" "}
                              {application.followUpDate < today
                                ? "overdue"
                                : "today"}
                            </span>
                          )}
                      </Link>
                      <div className="absolute right-2 top-2">
                        <button
                          aria-expanded={openMenuId === application.id}
                          aria-label={`Actions for ${application.company}`}
                          className="grid h-7 w-7 place-items-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5549bb]"
                          onClick={() =>
                            setOpenMenuId((current) =>
                              current === application.id ? null : application.id,
                            )
                          }
                          type="button"
                        >
                          <svg
                            aria-hidden="true"
                            fill="currentColor"
                            height="16"
                            viewBox="0 0 16 16"
                            width="16"
                          >
                            <circle cx="3" cy="8" r="1.25" />
                            <circle cx="8" cy="8" r="1.25" />
                            <circle cx="13" cy="8" r="1.25" />
                          </svg>
                        </button>
                        {openMenuId === application.id && (
                          <div
                            className="absolute right-0 top-8 z-20 min-w-32 rounded-lg border border-slate-200 bg-white p-1 shadow-lg"
                            role="menu"
                          >
                            <button
                              className="block w-full rounded px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50"
                              onClick={() => {
                                setEditingApplication(application);
                                setOpenMenuId(null);
                              }}
                              role="menuitem"
                              type="button"
                            >
                              Edit
                            </button>
                            <button
                              className="block w-full rounded px-3 py-2 text-left text-xs text-rose-700 hover:bg-rose-50"
                              onClick={() => {
                                setDeleteCandidate(application);
                                setOpenMenuId(null);
                              }}
                              role="menuitem"
                              type="button"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
              {columnApplications.length === 0 && (
                <p className="rounded-lg border border-dashed border-slate-300/80 px-3 py-5 text-center text-xs text-slate-500">
                  Drop a job here
                </p>
              )}
            </section>
          );
        })}
      </div>

      <AddJobDialog
        application={editingApplication ?? undefined}
        key={editingApplication?.id ?? "edit-job"}
        onOpenChange={(open) => {
          if (!open) setEditingApplication(null);
        }}
        open={Boolean(editingApplication)}
        variant="none"
      />

      {deleteCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <section
            aria-labelledby="confirm-delete-title"
            aria-modal="true"
            className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-2xl"
            role="alertdialog"
          >
            <h2
              className="text-base font-semibold text-slate-900"
              id="confirm-delete-title"
            >
              Delete this application?
            </h2>
            <p className="mt-2 text-sm leading-5 text-slate-600">
              Delete actions are disabled in this UI preview. No applications
              will be removed.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                onClick={closeDeleteConfirmation}
                type="button"
              >
                Close
              </button>
              <button
                className="rounded-lg bg-rose-600 px-3 py-2 text-sm font-semibold text-white opacity-70"
                onClick={closeDeleteConfirmation}
                type="button"
              >
                Delete
              </button>
            </div>
          </section>
        </div>
      )}

    </div>
  );
}
