"use client";

import { useState, type FormEvent } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export default function LoginForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Sign in is a UI preview. Connect an authentication provider to continue.");
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Input
        autoComplete="email"
        label="Email address"
        name="email"
        placeholder="you@example.com"
        required
        type="email"
      />
      <Input
        autoComplete="current-password"
        label="Password"
        name="password"
        placeholder="Enter your password"
        required
        type="password"
      />
      <Button className="mt-2 w-full" type="submit">
        Sign in
        <span aria-hidden="true" className="ml-2">
          →
        </span>
      </Button>
      {message && (
        <p className="text-sm leading-6 text-purpleblue-800" role="status">
          {message}
        </p>
      )}
    </form>
  );
}
