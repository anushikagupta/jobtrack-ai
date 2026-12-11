"use client";

import { useState, type FormEvent } from "react";
import type { ApplicationStatus, JobApplication } from "./dashboard-data";

const fieldClassName =
  "mt-1 block min-h-10 w-full rounded-lg border border-[#deddec] bg-white px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#8175d9] focus:ring-2 focus:ring-[#8175d9]/15";
const labelClassName = "text-xs font-medium text-slate-600";

type AddJobDialogProps = {
  initialStatus?: ApplicationStatus;
  variant?: "header" | "column" | "none";
  application?: JobApplication;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function AddJobDialog({
  initialStatus = "Wishlist",
  variant = "header",
  application,
  open,
  onOpenChange,
}: AddJobDialogProps) {
  const [localOpen, setLocalOpen] = useState(false);
  const isOpen = open ?? localOpen;

  function setIsOpen(nextOpen: boolean) {
    if (onOpenChange) onOpenChange(nextOpen);
    else setLocalOpen(nextOpen);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <>
      {variant === "header" ? (
        <button
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#5549bb] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4438a8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5549bb] sm:text-sm"
          onClick={() => setIsOpen(true)}
          type="button"
        >
          <span aria-hidden="true" className="text-base leading-none">+</span>
          Add job
        </button>
      ) : variant === "column" ? (
        <button
          aria-label={`Add job to ${initialStatus}`}
          className="grid h-7 w-7 place-items-center rounded-md bg-white/70 text-slate-500 transition hover:bg-white hover:text-purpleblue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5549bb]"
          onClick={() => setIsOpen(true)}
          type="button"
        >
          <svg aria-hidden="true" fill="none" height="14" viewBox="0 0 16 16" width="14">
            <path
              d="M8 3v10M3 8h10"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.7"
            />
          </svg>
        </button>
      ) : null}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            aria-labelledby="add-job-title"
            aria-modal="true"
            className="my-auto w-full max-w-3xl rounded-2xl bg-white shadow-2xl"
            role="dialog"
          >
            <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2
                  className="text-lg font-semibold tracking-tight"
                  id="add-job-title"
                >
                  {application ? "Edit job" : "Add job"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {application
                    ? "Update the job details in your tracker."
                    : "Save the role and its job description to your tracker."}
                </p>
              </div>
              <button
                aria-label="Close add job form"
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5549bb]"
                onClick={() => setIsOpen(false)}
                type="button"
              >
                <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 20 20" width="18">
                  <path
                    d="m5 5 10 10M15 5 5 15"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.7"
                  />
                </svg>
              </button>
            </header>

            <form className="space-y-4 p-5" onSubmit={handleSubmit}>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className={labelClassName}>
                  Company *
                  <input
                    autoFocus
                    className={fieldClassName}
                    defaultValue={application?.company ?? ""}
                    name="company"
                    placeholder="Company name"
                    required
                  />
                </label>
                <label className={labelClassName}>
                  Role *
                  <input
                    className={fieldClassName}
                    defaultValue={application?.role ?? ""}
                    name="role"
                    placeholder="e.g. Full Stack Developer"
                    required
                  />
                </label>
                <label className={labelClassName}>
                  Source *
                  <input
                    className={fieldClassName}
                    defaultValue={application?.source ?? ""}
                    name="source"
                    placeholder="LinkedIn, referral..."
                    required
                  />
                </label>
                <label className={labelClassName}>
                  Status
                  <select
                    className={fieldClassName}
                    defaultValue={application?.status ?? initialStatus}
                    name="status"
                    required
                  >
                    {(
                      [
                        "Wishlist",
                        "Applied",
                        "Interview",
                        "Offer",
                        "Rejected",
                      ] as const
                    ).map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={labelClassName}>
                  Applied date
                  <input
                    className={fieldClassName}
                    defaultValue={application?.appliedDate ?? ""}
                    name="appliedDate"
                    type="date"
                  />
                </label>
                <label className={labelClassName}>
                  Follow-up date
                  <input
                    className={fieldClassName}
                    defaultValue={application?.followUpDate ?? ""}
                    name="followUpDate"
                    type="date"
                  />
                </label>
                <label className={labelClassName}>
                  Location
                  <input
                    className={fieldClassName}
                    defaultValue={application?.location ?? ""}
                    name="location"
                    placeholder="City or remote"
                  />
                </label>
                <label className={labelClassName}>
                  Salary
                  <input
                    className={fieldClassName}
                    defaultValue={application?.salary ?? ""}
                    name="salary"
                    placeholder="Optional"
                  />
                </label>
              </div>
              <label className={labelClassName}>
                Job link
                <input
                  className={fieldClassName}
                  defaultValue={application?.jobLink ?? ""}
                  name="jobLink"
                  placeholder="https://..."
                  type="url"
                />
              </label>
              <label className={labelClassName}>
                Job description *
                <textarea
                  className={`${fieldClassName} min-h-32 resize-y bg-[#f7f6ff] py-3`}
                  defaultValue={application?.description ?? ""}
                  maxLength={20000}
                  name="description"
                  placeholder="Paste the full job description here. You can analyze its match from the application details."
                  required
                />
              </label>
              <label className={labelClassName}>
                Notes
                <textarea
                  className={`${fieldClassName} min-h-20 resize-y py-3`}
                  defaultValue={application?.notes ?? ""}
                  name="notes"
                  placeholder="Referral, recruiter details, or reminders..."
                />
              </label>
              <footer className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                  onClick={() => setIsOpen(false)}
                  type="button"
                >
                  Cancel
                </button>
                <button
                  className="rounded-lg bg-[#5549bb] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#4438a8]"
                  type="submit"
                >
                  {application ? "Save changes" : "Save job"}
                </button>
                {!application && (
                  <button
                    className="rounded-lg bg-[#8175d9] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#6e61cc]"
                    type="submit"
                  >
                    Save and analyze with AI
                  </button>
                )}
              </footer>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
