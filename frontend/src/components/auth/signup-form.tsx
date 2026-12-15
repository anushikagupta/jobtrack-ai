"use client";

import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { SignupData, signupUser } from "@/app/services/authService";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { validateEmail, validatePassword } from "./auth-validation";

type SignupErrors = {
  name?: string;
  email?: string;
  password?: string;
};

function validateName(name: string) {
  if (!name.trim()) {
    return "Full name is required.";
  }

  return undefined;
}

export default function SignupForm() {
  const [errors, setErrors] = useState<SignupErrors>({});
  const router = useRouter();

  const signupMutation = useMutation({
    mutationFn: signupUser,

    onSuccess: () => {
      toast.success("Account created successfully!");
      router.push("/login");
    },

    onError: (error: unknown) => {
      console.error("Signup failed:", error);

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
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const nextErrors: SignupErrors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
    };

    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.password) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    signupMutation.mutate({
      name: name.trim(),
      email: email.trim(),
      password,
    } satisfies SignupData);
  }

  return (
    <form className="space-y-4" noValidate onSubmit={handleSubmit}>
      <Input
        autoComplete="name"
        error={errors.name}
        label="Full name"
        name="name"
        onBlur={(event) =>
          setErrors((current) => ({
            ...current,
            name: validateName(event.currentTarget.value),
          }))
        }
        onChange={() =>
          setErrors((current) => ({ ...current, name: undefined }))
        }
        placeholder="Your name"
        required
      />
      <Input
        autoComplete="email"
        error={errors.email}
        label="Email address"
        name="email"
        onBlur={(event) =>
          setErrors((current) => ({
            ...current,
            email: validateEmail(event.currentTarget.value),
          }))
        }
        onChange={() =>
          setErrors((current) => ({ ...current, email: undefined }))
        }
        placeholder="you@example.com"
        required
        type="email"
      />
      <Input
        autoComplete="new-password"
        error={errors.password}
        hint="Use at least 8 characters."
        label="Password"
        minLength={8}
        name="password"
        onBlur={(event) =>
          setErrors((current) => ({
            ...current,
            password: validatePassword(event.currentTarget.value),
          }))
        }
        onChange={() =>
          setErrors((current) => ({ ...current, password: undefined }))
        }
        placeholder="Create a password"
        required
        type="password"
      />
      <Button
        className="mt-2 w-full"
        disabled={signupMutation.isPending}
        type="submit"
      >
        {signupMutation.isPending
          ? "Creating account..."
          : "Create account"}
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
