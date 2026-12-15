"use client";

import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { loginData, loginUser } from "@/app/services/authService";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useRouter } from "next/navigation";
import { validateEmail, validatePassword } from "./auth-validation";

type LoginErrors = {
  email?: string;
  password?: string;
};

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const router = useRouter();
  const loginMutation = useMutation({
    mutationFn: loginUser,

    onSuccess: (data) => {
      console.log("Login successful:", data);
      toast.success("Logged in successfully!");
      router.push("/dashboard");
    },

    onError: (error: unknown) => {
      console.error("Login failed:", error);

      const serverMessage =
        axios.isAxiosError<{ message?: string }>(error)
          ? error.response?.data?.message
          : undefined;

      toast.error(
        serverMessage ||
        (error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."),
      );
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const emailInput = event.currentTarget.elements.namedItem(
      "email",
    ) as HTMLInputElement;
    const passwordInput = event.currentTarget.elements.namedItem(
      "password",
    ) as HTMLInputElement;
    const email = emailInput.value;
    const password = passwordInput.value;
    const nextErrors: LoginErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    loginMutation.mutate({
      email: email.trim(),
      password,
    } satisfies loginData);
  }

  return (
    <form className="space-y-4" noValidate onSubmit={handleSubmit}>
      <Input
        autoComplete="email"
        error={errors.email}
        label="Email address"
        name="email"
        onBlur={(event) => {
          const input = event.currentTarget;
          window.setTimeout(() => {
            setErrors((current) => ({
              ...current,
              email: validateEmail(input.value),
            }));
          }, 0);
        }}
        onInput={() =>
          setErrors((current) => ({ ...current, email: undefined }))
        }
        placeholder="you@example.com"
        required
        type="email"
      />
      <Input
        autoComplete="current-password"
        endAdornment={
          <button
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="text-slate-500 transition hover:text-slate-700"
            onClick={() => setShowPassword((visible) => !visible)}
            type="button"
          >
            {showPassword ? (
              <svg
                aria-hidden="true"
                fill="none"
                height="20"
                viewBox="0 0 24 24"
                width="20"
              >
                <path
                  d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 4.2A10.7 10.7 0 0112 4c5.5 0 9 4.5 10 8a11.6 11.6 0 01-2.1 3.8M6.6 6.6A11.8 11.8 0 002 12c1 3.5 4.5 8 10 8a9.8 9.8 0 004.1-.9"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                fill="none"
                height="20"
                viewBox="0 0 24 24"
                width="20"
              >
                <path
                  d="M2 12s3.5-8 10-8 10 8 10 8-3.5 8-10 8S2 12 2 12z"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="3"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            )}
          </button>
        }
        error={errors.password}
        label="Password"
        minLength={8}
        name="password"
        onBlur={(event) => {
          const input = event.currentTarget;
          window.setTimeout(() => {
            setErrors((current) => ({
              ...current,
              password: validatePassword(input.value),
            }));
          }, 0);
        }}
        onInput={() =>
          setErrors((current) => ({ ...current, password: undefined }))
        }
        placeholder="Enter your password"
        required
        type={showPassword ? "text" : "password"}
      />
      <Button
        className="mt-2 w-full"
        disabled={loginMutation.isPending}
        type="submit"
      >
        {loginMutation.isPending ? "Signing in..." : "Sign in"}
        <span aria-hidden="true" className="ml-2">
          →
        </span>
      </Button>
      <ToastContainer
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        position="top-right"
      />
    </form>
  );
}
