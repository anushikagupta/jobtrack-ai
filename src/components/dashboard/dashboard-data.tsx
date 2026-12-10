"use client";

import {
  createContext,
  useEffect,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type ApplicationStatus =
  | "Wishlist"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected";

export type ApplicationAnalysis = {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
};

export type StatusHistoryEntry = {
  status: ApplicationStatus;
  date: string;
};

export type JobApplication = {
  id: string;
  company: string;
  role: string;
  source: string;
  status: ApplicationStatus;
  statusHistory: StatusHistoryEntry[];
  appliedDate: string;
  followUpDate: string;
  location: string;
  salary: string;
  jobLink: string;
  description: string;
  notes: string;
  analysis?: ApplicationAnalysis;
  coverLetter: string;
};

type DashboardData = {
  applications: JobApplication[];
  isReady: boolean;
  updateStatus: (id: string, status: ApplicationStatus) => boolean;
  analyzeApplication: (id: string) => void;
  generateCoverLetter: (id: string, tone: string) => void;
  updateNotes: (id: string, notes: string) => void;
  updateCoverLetter: (id: string, coverLetter: string) => void;
};

const knownSkills = [
  "React",
  "Node.js",
  "MongoDB",
  "REST APIs",
  "TypeScript",
  "Docker",
  "AWS",
];
const resumeSkills = ["React", "Node.js", "MongoDB", "REST APIs"];

const seedApplications: JobApplication[] = [
  {
    id: "swiggy",
    company: "Swiggy",
    role: "Backend Dev",
    source: "LinkedIn",
    status: "Wishlist",
    statusHistory: [{ status: "Wishlist", date: "2026-12-02" }],
    appliedDate: "2026-12-02",
    followUpDate: "",
    location: "Bengaluru",
    salary: "",
    jobLink: "",
    description: "Backend developer role building services for a growing team.",
    notes: "",
    coverLetter: "",
  },
  {
    id: "zoho",
    company: "Zoho",
    role: "MERN Dev",
    source: "LinkedIn",
    status: "Applied",
    statusHistory: [{ status: "Applied", date: "2026-12-02" }],
    appliedDate: "2026-12-02",
    followUpDate: "2026-12-12",
    location: "Chennai",
    salary: "",
    jobLink: "",
    description: "Build web applications with React, Node.js and MongoDB.",
    notes: "",
    analysis: {
      score: 78,
      matchedSkills: ["React", "Node.js", "MongoDB"],
      missingSkills: [],
      suggestions: ["Highlight a recent full-stack project in your resume."],
    },
    coverLetter: "",
  },
  {
    id: "razorpay",
    company: "Razorpay",
    role: "Node Dev",
    source: "Referral",
    status: "Applied",
    statusHistory: [{ status: "Applied", date: "2026-12-05" }],
    appliedDate: "2026-12-05",
    followUpDate: "2026-12-10",
    location: "Bengaluru",
    salary: "",
    jobLink: "",
    description: "Develop reliable Node.js services and REST APIs.",
    notes: "",
    analysis: {
      score: 55,
      matchedSkills: ["Node.js", "REST APIs"],
      missingSkills: [],
      suggestions: ["Add measurable outcomes from your API work."],
    },
    coverLetter: "",
  },
  {
    id: "freshworks",
    company: "Freshworks",
    role: "Full Stack Dev",
    source: "LinkedIn",
    status: "Interview",
    statusHistory: [
      { status: "Applied", date: "2026-12-02" },
      { status: "Interview", date: "2026-12-07" },
    ],
    appliedDate: "2026-12-02",
    followUpDate: "2026-12-12",
    location: "Bengaluru",
    salary: "12-15 LPA",
    jobLink: "",
    description:
      "We are looking for a developer with React, Node.js, MongoDB, TypeScript and Docker experience.",
    notes: "Recruiter: Priya\nRound 1: DSA + JS basics\nPrepare: MongoDB indexing and system design.",
    analysis: {
      score: 72,
      matchedSkills: ["React", "Node.js", "MongoDB"],
      missingSkills: ["TypeScript", "Docker"],
      suggestions: [
        "Add a TypeScript project to your resume.",
        "Mention Docker usage in your deployment work.",
        "Add numbers to your project achievements.",
      ],
    },
    coverLetter: "",
  },
  {
    id: "startup-x",
    company: "Startup X",
    role: "MERN Dev",
    source: "Company site",
    status: "Offer",
    statusHistory: [
      { status: "Applied", date: "2026-11-29" },
      { status: "Offer", date: "2026-12-06" },
    ],
    appliedDate: "2026-11-29",
    followUpDate: "",
    location: "Remote",
    salary: "",
    jobLink: "",
    description: "MERN developer to build and ship customer-facing features.",
    notes: "",
    analysis: {
      score: 91,
      matchedSkills: ["React", "Node.js", "MongoDB"],
      missingSkills: [],
      suggestions: ["Prepare examples of features you shipped end to end."],
    },
    coverLetter: "",
  },
  {
    id: "company-y",
    company: "Company Y",
    role: "React Dev",
    source: "Naukri",
    status: "Rejected",
    statusHistory: [
      { status: "Applied", date: "2026-11-25" },
      { status: "Rejected", date: "2026-12-03" },
    ],
    appliedDate: "2026-11-25",
    followUpDate: "",
    location: "Hyderabad",
    salary: "",
    jobLink: "",
    description: "Frontend developer experienced with React.",
    notes: "",
    analysis: {
      score: 38,
      matchedSkills: ["React"],
      missingSkills: [],
      suggestions: ["Add more detail about the scope of your React projects."],
    },
    coverLetter: "",
  },
];

const DashboardDataContext = createContext<DashboardData | null>(null);

function isJobApplication(value: unknown): value is JobApplication {
  if (typeof value !== "object" || value === null) return false;
  const application = value as Record<string, unknown>;
  const statuses: ApplicationStatus[] = [
    "Wishlist",
    "Applied",
    "Interview",
    "Offer",
    "Rejected",
  ];

  return (
    typeof application.id === "string" &&
    typeof application.company === "string" &&
    typeof application.role === "string" &&
    typeof application.source === "string" &&
    typeof application.status === "string" &&
    statuses.includes(application.status as ApplicationStatus) &&
    typeof application.appliedDate === "string" &&
    typeof application.followUpDate === "string" &&
    typeof application.location === "string" &&
    typeof application.salary === "string" &&
    typeof application.jobLink === "string" &&
    typeof application.description === "string" &&
    typeof application.notes === "string" &&
    typeof application.coverLetter === "string" &&
    (application.statusHistory === undefined ||
      isStatusHistory(application.statusHistory)) &&
    (application.analysis === undefined ||
      isApplicationAnalysis(application.analysis))
  );
}

function isApplicationAnalysis(value: unknown): value is ApplicationAnalysis {
  if (typeof value !== "object" || value === null) return false;
  const analysis = value as Record<string, unknown>;
  return (
    typeof analysis.score === "number" &&
    Array.isArray(analysis.matchedSkills) &&
    analysis.matchedSkills.every((skill) => typeof skill === "string") &&
    Array.isArray(analysis.missingSkills) &&
    analysis.missingSkills.every((skill) => typeof skill === "string") &&
    Array.isArray(analysis.suggestions) &&
    analysis.suggestions.every((suggestion) => typeof suggestion === "string")
  );
}

function isStatusHistory(value: unknown): value is StatusHistoryEntry[] {
  return (
    Array.isArray(value) &&
    value.every(
      (entry) =>
        typeof entry === "object" &&
        entry !== null &&
        typeof entry.status === "string" &&
        [
          "Wishlist",
          "Applied",
          "Interview",
          "Offer",
          "Rejected",
        ].includes(entry.status) &&
        typeof entry.date === "string",
    )
  );
}

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createAnalysis(description: string): ApplicationAnalysis {
  const mentionedSkills = knownSkills.filter((skill) =>
    description.toLowerCase().includes(skill.toLowerCase()),
  );
  const matchedSkills = mentionedSkills.filter((skill) =>
    resumeSkills.includes(skill),
  );
  const missingSkills = mentionedSkills.filter(
    (skill) => !resumeSkills.includes(skill),
  );
  const score =
    mentionedSkills.length === 0
      ? 0
      : Math.round((matchedSkills.length / mentionedSkills.length) * 100);

  return {
    score,
    matchedSkills,
    missingSkills,
    suggestions: missingSkills.length
      ? missingSkills.map((skill) => `Add a project that demonstrates ${skill}.`)
      : ["Highlight measurable results from your most relevant projects."],
  };
}

export function DashboardDataProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] =
    useState<JobApplication[]>(seedApplications);
  const [storageReady, setStorageReady] = useState(false);
  const [storageError, setStorageError] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    try {
      const savedApplications = window.localStorage.getItem(
        "jobtrack-applications",
      );
      if (savedApplications) {
        const parsed: unknown = JSON.parse(savedApplications);
        if (!Array.isArray(parsed) || !parsed.every(isJobApplication)) {
          setStorageError(
            "Saved applications could not be read. Current changes will stay in memory.",
          );
          return;
        }
        setApplications(
          parsed.map((application) => ({
            ...application,
            statusHistory:
              application.statusHistory?.length
                ? application.statusHistory
                : [
                    {
                      status: application.status,
                      date: application.appliedDate || localDateString(),
                    },
                  ],
          })),
        );
      }
      setStorageReady(true);
    } catch {
      setStorageError(
        "Browser storage is unavailable. Current changes will stay in memory.",
      );
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(
        "jobtrack-applications",
        JSON.stringify(applications),
      );
      setStorageError("");
    } catch {
      setStorageError(
        "Changes could not be saved in browser storage and may not survive a refresh.",
      );
    }
  }, [applications, storageReady]);

  function updateStatus(id: string, status: ApplicationStatus) {
    if (!storageReady) {
      setToastMessage("Jobs are still loading. Please try moving the card again.");
      return false;
    }

    const application = applications.find((item) => item.id === id);
    if (!application) {
      setToastMessage("This job could not be updated. Refresh and try again.");
      return false;
    }
    if (application.status === status) return true;

    const nextApplications = applications.map((item) =>
      item.id === id
        ? {
            ...item,
            status,
            statusHistory: [
              ...item.statusHistory,
              { status, date: localDateString() },
            ],
          }
        : item,
    );

    try {
      window.localStorage.setItem(
        "jobtrack-applications",
        JSON.stringify(nextApplications),
      );
    } catch {
      setToastMessage(
        "Could not save this status change. The card was returned to its previous column.",
      );
      return false;
    }

    setApplications(nextApplications);
    setToastMessage("");
    return true;
  }

  function analyzeApplication(id: string) {
    setApplications((current) =>
      current.map((application) =>
        application.id === id
          ? {
              ...application,
              analysis: createAnalysis(application.description),
            }
          : application,
      ),
    );
  }

  function generateCoverLetter(id: string, tone: string) {
    setApplications((current) =>
      current.map((application) => {
        if (application.id !== id || !application.analysis) return application;
        const skills = application.analysis.matchedSkills;
        const skillLine = skills.length
          ? ` My experience with ${skills.join(", ")} aligns well with the role.`
          : "";
        const opening =
          tone === "Confident"
            ? `I am confident I can make a strong contribution as the ${application.role} at ${application.company}.`
            : tone === "Warm"
              ? `I was glad to find the ${application.role} opportunity at ${application.company}, and I am excited to apply.`
              : `I am excited to apply for the ${application.role} position at ${application.company}.`;

        return {
          ...application,
          coverLetter: `Dear Hiring Manager,\n\n${opening}${skillLine} I would welcome the opportunity to contribute to your team and help build thoughtful products.\n\nThank you for your consideration. I look forward to discussing how I can contribute.\n\nSincerely,\nYour Name`,
        };
      }),
    );
  }

  function updateNotes(id: string, notes: string) {
    setApplications((current) =>
      current.map((application) =>
        application.id === id ? { ...application, notes } : application,
      ),
    );
  }

  function updateCoverLetter(id: string, coverLetter: string) {
    setApplications((current) =>
      current.map((application) =>
        application.id === id
          ? { ...application, coverLetter }
          : application,
      ),
    );
  }

  return (
    <DashboardDataContext.Provider
      value={{
        applications,
        isReady: storageReady,
        updateStatus,
        analyzeApplication,
        generateCoverLetter,
        updateNotes,
        updateCoverLetter,
      }}
    >
      {children}
      {storageError && (
        <p
          className="fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 shadow-lg"
          role="alert"
        >
          {storageError}
        </p>
      )}
      {toastMessage && (
        <div
          className="fixed bottom-4 right-4 z-[60] flex max-w-sm items-start gap-3 rounded-lg border border-rose-200 bg-white px-4 py-3 text-xs text-rose-800 shadow-xl"
          role="alert"
        >
          <span>{toastMessage}</span>
          <button
            aria-label="Dismiss notification"
            className="ml-auto shrink-0 rounded p-0.5 text-rose-500 hover:bg-rose-50 hover:text-rose-800"
            onClick={() => setToastMessage("")}
            type="button"
          >
            <svg aria-hidden="true" fill="none" height="14" viewBox="0 0 16 16" width="14">
              <path
                d="m4 4 8 8m0-8-8 8"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        </div>
      )}
    </DashboardDataContext.Provider>
  );
}

export function useDashboardData() {
  const context = useContext(DashboardDataContext);
  if (!context) {
    throw new Error(
      "useDashboardData must be used within DashboardDataProvider.",
    );
  }
  return context;
}
