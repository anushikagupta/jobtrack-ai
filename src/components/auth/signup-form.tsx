"use client";

import { useState, type FormEvent } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";

export default function SignupForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Account creation is a UI preview. Connect an authentication provider to continue.");
  }

  return (
    <Card className="p-6 sm:p-8">
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          autoComplete="name"
          label="Full name"
          name="name"
          placeholder="Your name"
          required
        />
        <Input
          autoComplete="email"
          label="Email address"
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
        <Input
          autoComplete="new-password"
          hint="Use at least 8 characters."
          label="Password"
          minLength={8}
          name="password"
          placeholder="Create a password"
          required
          type="password"
        />
        <Button className="mt-2 w-full" type="submit">
          Create account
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

      <p className="mt-6 text-center text-xs leading-5 text-slate-500">
        Your job search deserves a little more structure. Start with one
        organized place for every opportunity.
      </p>
    </Card>
  );
}
