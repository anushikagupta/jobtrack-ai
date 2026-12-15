"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ToastContainer, toast } from "react-toastify";
import { logoutUser } from "@/app/services/authService";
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
  const router = useRouter();
  const queryClient = useQueryClient();

  async function handleLogout() {
    try {
      await logoutUser();
      await queryClient.cancelQueries({
        queryKey: ["currentUser"],
        exact: true,
      });
      queryClient.removeQueries({
        queryKey: ["currentUser"],
        exact: true,
      });
      toast.success("Logged out successfully.");
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Unable to log out. Please try again.");
    }
  }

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
          <button
            className="mt-auto rounded-lg px-2 py-2 text-xs text-indigo-100 transition hover:bg-white/10 hover:text-white sm:px-3 sm:text-sm"
            onClick={handleLogout}
            type="button"
          > 
            Log out
          </button>
        </aside>
        <main className="min-w-0 flex-1 p-3 sm:p-5 lg:p-7">{children}</main>
      </div>
      <ToastContainer
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        position="top-right"
      />
    </DashboardDataProvider>
  );
}
