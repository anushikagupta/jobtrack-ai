"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { DashboardDataProvider } from "./dashboard-data";

const navigation = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Board", href: "/dashboard/board" },
  { label: "Applications", href: "/dashboard/applications" },
  { label: "Resumes", href: "/dashboard/resumes" },
  { label: "Profile", href: "/dashboard/profile" },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <DashboardDataProvider>
      <div className="flex min-h-screen bg-[#f7f7fc] text-[#171a38]">
        <aside className="flex w-28 shrink-0 flex-col bg-[#27235e] px-2 py-4 text-white sm:w-40 sm:px-3">
          <Link
            className="mb-7 px-1 text-sm font-bold tracking-tight sm:px-2 sm:text-base"
            href="/"
          >
            JobTrack <span className="text-purpleblue-300">AI</span>
          </Link>
          <nav aria-label="Dashboard navigation" className="space-y-1">
            {navigation.map((item) => {
              const active =
                item.href === "/dashboard"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Link
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-lg px-2 py-2 text-xs transition sm:px-3 sm:text-sm ${
                    active
                      ? "bg-[#5549bb] text-white"
                      : "text-indigo-100 hover:bg-white/10 hover:text-white"
                  }`}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="min-w-0 flex-1 p-3 sm:p-5 lg:p-7">{children}</main>
      </div>
    </DashboardDataProvider>
  );
}
