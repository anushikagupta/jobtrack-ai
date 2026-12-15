"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { useAuth } from "../../hooks/useAuth";

interface RouteGuardProps {
  children: React.ReactNode;
  type: "public" | "protected";
}

export default function RouteGuard({
  children,
  type,
}: RouteGuardProps) {
  const router = useRouter();

  const { data, isPending, error } = useAuth();

  const isUnauthorized =
    isAxiosError(error) &&
    error.response?.status === 401;

  const isAuthenticated = !!data?.user;

  useEffect(() => {
    if (isPending) return;

    if (type === "protected" && isUnauthorized) {
      router.replace("/login");
    }

    if (type === "public" && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [
    type,
    isPending,
    isUnauthorized,
    isAuthenticated,
    router,
  ]);

  if (isPending) {
    return <div>Checking authentication...</div>;
  }

  if (type === "protected" && isUnauthorized) {
    return null;
  }

  if (type === "public" && isAuthenticated) {
    return null;
  }

  if (error && !isUnauthorized) {
    return <div>Unable to verify your session. Please try again.</div>;
  }

  return <>{children}</>;
}