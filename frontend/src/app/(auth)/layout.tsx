import type { ReactNode } from "react";
import RouteGuard from "@/components/auth/RouteGuard";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <RouteGuard type="public">{children}</RouteGuard>;
}
