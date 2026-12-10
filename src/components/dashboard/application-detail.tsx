"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  useDashboardData,
  type JobApplication,
} from "./dashboard-data";

const tabs = ["Overview", "AI Insights", "Cover Letter", "Notes"] as const;
type ApplicationTab = (typeof tabs)[number];

function formatDate(date: string) {
  if (!date) return "—";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ application }: { application: JobApplication }) {
  const styles: Record<string, string> = {
    Wishlist: "bg-stone-100 text-stone-700",
    Applied: "bg-sky-50 text-sky-800",
    Interview: "bg-amber-50 text-amber-900",
    Offer: "bg-emerald-50 text-emerald-800",
    Rejected: "bg-rose-50 text-rose-800",
  };
  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-medium ${styles[application.status]}`}
    >
      {application.status}
    </span>
  );
}

export function ApplicationDetail({
  applicationId,
}: {
  applicationId: string;
}) {
  const {
    applications,
    analyzeApplication,
    generateCoverLetter,
    updateNotes,
    updateCoverLetter,
  } = useDashboardData();
  const application = applications.find((item) => item.id === applicationId);
  const [activeTab, setActiveTab] = useState<ApplicationTab>("Overview");
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [notesDraft, setNotesDraft] = useState(application?.notes ?? "");
  const [coverLetterDraft, setCoverLetterDraft] = useState(
    application?.coverLetter ?? "",
  );
  const [coverLetterTone, setCoverLetterTone] = useState("Formal");
  const [analysisState, setAnalysisState] = useState<
    "idle" | "loading" | "success" | "error"
  >(application?.analysis ? "success" : "idle");
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    setNotesDraft(application?.notes ?? "");
    setCoverLetterDraft(application?.coverLetter ?? "");
  }, [application?.notes, application?.coverLetter]);

  useEffect(() => {
    setSaveMessage("");
  }, [application?.id]);

  useEffect(() => {
    setAnalysisState(application?.analysis ? "success" : "idle");
  }, [application?.id, application?.analysis]);

  if (!application) {
    return (
      <section className="mx-auto max-w-3xl rounded-xl border border-[#e1e0f1] bg-white p-6">
        <h1 className="text-lg font-semibold">Application not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          This job is not available in the current dashboard session.
        </p>
        <Link
          className="mt-4 inline-block text-sm font-medium text-purpleblue-700 hover:underline"
          href="/dashboard/applications"
        >
          Return to applications
        </Link>
      </section>
    );
  }

  function saveNotes() {
    updateNotes(application.id, notesDraft);
    setSaveMessage("Notes saved to this browser.");
  }

  function saveCoverLetter() {
    updateCoverLetter(application.id, coverLetterDraft);
    setSaveMessage("Cover letter saved to this browser.");
  }

  async function runAnalysis() {
    setAnalysisState("loading");
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    try {
      analyzeApplication(application.id);
      setAnalysisState("success");
      setSaveMessage(
        "Demo analysis complete. Connect an AI provider for production results.",
      );
    } catch {
      setAnalysisState("error");
      setSaveMessage("Analysis could not be completed. Please try again.");
    }
  }

  async function copyCoverLetter() {
    try {
      await navigator.clipboard.writeText(coverLetterDraft);
      setSaveMessage("Cover letter copied.");
    } catch {
      setSaveMessage("Could not access the clipboard. Select and copy the draft.");
    }
  }

  const description =
    application.description || "No job description has been added for this role.";
  const shortDescription =
    description.length > 180 ? `${description.slice(0, 180).trim()}…` : description;

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-purpleblue-700"
            href="/dashboard/applications"
          >
            <svg aria-hidden="true" fill="none" height="14" viewBox="0 0 16 16" width="14">
              <path
                d="M10 3 5 8l5 5M5 8h8"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
            Back to applications
          </Link>
          <h1 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
            {application.company}: {application.role}
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            {[application.location, application.source, `Applied ${formatDate(application.appliedDate)}`]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
        <StatusBadge application={application} />
      </header>

      <section className="overflow-hidden rounded-xl border border-[#e1e0f1] bg-white">
        <div
          aria-label="Application detail tabs"
          className="flex overflow-x-auto border-b border-slate-200 px-4"
          role="tablist"
        >
          {tabs.map((tab) => (
            <button
              aria-controls="application-tab-panel"
              aria-selected={activeTab === tab}
              className={`min-h-11 shrink-0 border-b-2 px-3 text-xs font-medium transition ${
                activeTab === tab
                  ? "border-[#5549bb] text-[#5549bb]"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
              id={`tab-${tab.toLowerCase().replaceAll(" ", "-")}`}
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setSaveMessage("");
              }}
              role="tab"
              type="button"
            >
              {tab}
            </button>
          ))}
        </div>

        <div
          aria-labelledby={`tab-${activeTab.toLowerCase().replaceAll(" ", "-")}`}
          className="min-h-72 bg-[#f7f6fc] p-4 sm:p-5"
          id="application-tab-panel"
          role="tabpanel"
        >
          {activeTab === "Overview" && (
            <div className="space-y-3">
              <section className="grid gap-x-8 gap-y-4 rounded-xl border border-[#e1e0f1] bg-white p-4 sm:grid-cols-2">
                {[
                  ["Location", application.location || "Not specified"],
                  ["Source", application.source || "Not specified"],
                  ["Salary", application.salary || "Not specified"],
                  ["Applied on", formatDate(application.appliedDate)],
                  ["Follow-up", formatDate(application.followUpDate)],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-[11px] text-slate-400">{label}</p>
                    <p className="mt-0.5 text-xs font-medium text-slate-700">
                      {value}
                    </p>
                  </div>
                ))}
                <div>
                  <p className="text-[11px] text-slate-400">Job link</p>
                  {application.jobLink ? (
                    <a
                      className="mt-0.5 inline-block text-xs font-medium text-purpleblue-700 hover:underline"
                      href={application.jobLink}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Open posting
                    </a>
                  ) : (
                    <p className="mt-0.5 text-xs font-medium text-slate-700">
                      Not added
                    </p>
                  )}
                </div>
              </section>

              <section className="rounded-xl border border-[#e1e0f1] bg-white p-4">
                <h2 className="text-[11px] font-medium text-slate-500">
                  Status timeline
                </h2>
                <ol className="mt-2 space-y-2 text-xs">
                  {application.statusHistory.map((entry, index) => (
                    <li
                      className="flex items-center gap-2"
                      key={`${entry.status}-${entry.date}-${index}`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          entry.status === application.status
                            ? "bg-purpleblue-600"
                            : "bg-sky-500"
                        }`}
                      />
                      <span className="font-medium">{entry.status}</span>
                      <span className="text-slate-400">
                        {formatDate(entry.date)}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="rounded-xl border border-[#e1e0f1] bg-white p-4">
                <h2 className="text-[11px] font-medium text-slate-500">
                  Job description
                </h2>
                <p className="mt-1.5 whitespace-pre-wrap text-xs leading-5 text-slate-600">
                  {showFullDescription ? description : shortDescription}
                  {description.length > 180 && (
                    <button
                      className="ml-1 font-medium text-purpleblue-700 hover:underline"
                      onClick={() =>
                        setShowFullDescription((current) => !current)
                      }
                      type="button"
                    >
                      {showFullDescription ? "Show less" : "Show more"}
                    </button>
                  )}
                </p>
              </section>
            </div>
          )}

          {activeTab === "AI Insights" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  {application.analysis
                    ? "Analysis is available for this job."
                    : "Compare the job description with your resume skills."}
                </p>
                <button
                  className="rounded-lg border border-[#a69cf0] bg-white px-3 py-2 text-xs font-medium text-purpleblue-700 transition hover:bg-purpleblue-50 disabled:cursor-wait disabled:opacity-70"
                  disabled={analysisState === "loading"}
                  onClick={runAnalysis}
                  type="button"
                >
                  {analysisState === "loading"
                    ? "Analyzing..."
                    : application.analysis
                      ? "Re-analyze"
                      : "Analyze match with AI"}
                </button>
              </div>

              {analysisState === "error" && (
                <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800" role="alert">
                  {saveMessage}
                </p>
              )}
              {analysisState === "loading" && (
                <p className="text-xs text-slate-500" role="status">
                  Comparing the job description with your demo resume skills…
                </p>
              )}

              {application.analysis ? (
                <>
                  <section className="flex flex-wrap items-center gap-4 rounded-xl border border-[#c9c2ff] bg-white p-4">
                    <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-[5px] border-emerald-500 text-base font-semibold">
                      {application.analysis.score}%
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold">
                        {application.analysis.score >= 70
                          ? "Good fit"
                          : application.analysis.score >= 40
                            ? "Potential fit"
                            : "Skills to build"}
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        {application.analysis.matchedSkills.length} matched
                        skills · {application.analysis.missingSkills.length}{" "}
                        missing skills
                      </p>
                    </div>
                  </section>
                  <section className="rounded-xl border border-[#e1e0f1] bg-white p-4">
                    <h2 className="text-xs font-medium text-slate-500">
                      Matched skills
                    </h2>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {application.analysis.matchedSkills.length ? (
                        application.analysis.matchedSkills.map((skill) => (
                          <span
                            className="rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-800"
                            key={skill}
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-400">
                          No known skills matched.
                        </span>
                      )}
                    </div>
                    <h2 className="mt-4 text-xs font-medium text-slate-500">
                      Missing skills
                    </h2>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {application.analysis.missingSkills.length ? (
                        application.analysis.missingSkills.map((skill) => (
                          <span
                            className="rounded-md bg-rose-50 px-2 py-1 text-[11px] font-medium text-rose-800"
                            key={skill}
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-400">
                          No missing skills found.
                        </span>
                      )}
                    </div>
                  </section>
                  <section className="rounded-xl border border-[#e1e0f1] bg-white p-4">
                    <h2 className="text-xs font-medium text-slate-500">
                      Suggestions
                    </h2>
                    <ol className="mt-2 list-inside list-decimal space-y-1.5 text-xs text-slate-700">
                      {application.analysis.suggestions.map((suggestion) => (
                        <li key={suggestion}>{suggestion}</li>
                      ))}
                    </ol>
                  </section>
                </>
              ) : (
                <section className="rounded-xl border border-dashed border-[#c9c2ff] bg-white p-8 text-center">
                  <h2 className="text-sm font-semibold">Ready to analyze</h2>
                  <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-slate-500">
                    Run a demo skill comparison to see matched skills, gaps, and
                    suggestions. A production AI provider is not connected yet.
                  </p>
                </section>
              )}
              {saveMessage && analysisState !== "error" && (
                <p className="text-xs text-slate-500" role="status">
                  {saveMessage}
                </p>
              )}
            </div>
          )}

          {activeTab === "Cover Letter" && (
            <section className="rounded-xl border border-[#e1e0f1] bg-white p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold">Cover letter draft</h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {application.coverLetter
                      ? "Edit the generated draft before you use it."
                      : "Run an analysis first to tailor a draft to this job."}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="sr-only" htmlFor="cover-letter-tone">
                    Cover letter tone
                  </label>
                  <select
                    className="min-h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-700 outline-none focus:border-[#8175d9]"
                    disabled={!application.analysis}
                    id="cover-letter-tone"
                    onChange={(event) => setCoverLetterTone(event.target.value)}
                    value={coverLetterTone}
                  >
                    {["Formal", "Confident", "Warm"].map((tone) => (
                      <option key={tone} value={tone}>
                        {tone}
                      </option>
                    ))}
                  </select>
                  <button
                    className="rounded-lg bg-[#8175d9] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#6e61cc] disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={!application.analysis}
                    onClick={() => {
                      generateCoverLetter(application.id, coverLetterTone);
                      setSaveMessage(
                        "Demo draft generated. Review and edit it before use.",
                      );
                    }}
                    type="button"
                  >
                    {application.coverLetter ? "Regenerate" : "Generate"}
                  </button>
                </div>
              </div>
              <textarea
                aria-label="Editable cover letter"
                className="min-h-64 w-full resize-y rounded-lg border border-[#d9d5f7] bg-white p-3 text-sm leading-6 text-slate-700 outline-none focus:border-[#8175d9] focus:ring-2 focus:ring-[#8175d9]/15 disabled:bg-slate-50"
                disabled={!application.analysis}
                onChange={(event) => setCoverLetterDraft(event.target.value)}
                placeholder="Your generated cover letter will appear here..."
                value={coverLetterDraft}
              />
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    className="rounded-lg border border-[#a69cf0] bg-white px-3 py-2 text-xs font-medium text-purpleblue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={!coverLetterDraft.trim()}
                    onClick={copyCoverLetter}
                    type="button"
                  >
                    Copy
                  </button>
                  <button
                    className="rounded-lg bg-[#5549bb] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#4438a8] disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={!application.analysis || !coverLetterDraft.trim()}
                    onClick={saveCoverLetter}
                    type="button"
                  >
                    Save
                  </button>
                </div>
                <p className="text-right text-xs text-slate-500" role="status">
                  {saveMessage}
                </p>
              </div>
            </section>
          )}

          {activeTab === "Notes" && (
            <section className="rounded-xl border border-[#e1e0f1] bg-white p-4">
              <h2 className="text-sm font-semibold">Private notes</h2>
              <p className="mt-1 text-xs text-slate-500">
                Keep interview prep, recruiter details, and follow-up reminders.
              </p>
              <textarea
                aria-label="Application notes"
                className="mt-3 min-h-40 w-full resize-y rounded-lg border border-[#d9d5f7] bg-white p-3 text-sm leading-5 text-slate-700 outline-none focus:border-[#8175d9] focus:ring-2 focus:ring-[#8175d9]/15"
                onChange={(event) => setNotesDraft(event.target.value)}
                placeholder="Add your notes here..."
                value={notesDraft}
              />
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-xs text-slate-500" role="status">
                  {saveMessage}
                </p>
                <button
                  className="rounded-lg bg-[#5549bb] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#4438a8]"
                  onClick={saveNotes}
                  type="button"
                >
                  Save notes
                </button>
              </div>
            </section>
          )}
        </div>
      </section>
    </div>
  );
}
