"use client";

import { useState, type FormEvent } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";

export default function LoginForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Sign in is a UI preview. Connect an authentication provider to continue.");
  }

  return (
    <Card className="p-6 sm:p-8">
      <form className="space-y-5" onSubmit={handleSubmit}>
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

      <div className="my-6 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium text-slate-400">WELCOME BACK</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>
      <p className="text-center text-xs leading-5 text-slate-500">
        Your applications and next steps, all in one place.
      </p>
    </Card>
  );
}
