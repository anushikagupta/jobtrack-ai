import type { ReactNode } from "react";
import RouteGuard from "@/components/auth/RouteGuard";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RouteGuard type="protected">
      <DashboardShell>{children}</DashboardShell>
    </RouteGuard>
  );
}
