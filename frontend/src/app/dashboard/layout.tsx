import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { AUTH_COOKIE_NAME } from "@/lib/auth-cookie";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cookieStore = await cookies();

  if (!cookieStore.get(AUTH_COOKIE_NAME)?.value) {
    redirect("/login");
  }

  return <DashboardShell>{children}</DashboardShell>;
}
