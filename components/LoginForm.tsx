"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { DEMO_ACCOUNTS, signIn } from "@/lib/auth";

export function LoginForm() {
  const uid = useId();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const session = signIn(email, password);
    if (!session) {
      setError("That email and password do not match. Use one of the demo accounts below.");
      return;
    }
    router.push("/portal");
  }

  function fill(i: number) {
    setEmail(DEMO_ACCOUNTS[i].email);
    setPassword(DEMO_ACCOUNTS[i].password);
    setError("");
  }

  return (
    <div>
      <form onSubmit={submit} noValidate className="space-y-5">
        <div>
          <label className="label" htmlFor={`${uid}-email`}>Email</label>
          <input
            id={`${uid}-email`}
            type="email"
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            aria-invalid={!!error}
            aria-describedby={error ? `${uid}-err` : undefined}
          />
        </div>
        <div>
          <label className="label" htmlFor={`${uid}-pw`}>Password</label>
          <input
            id={`${uid}-pw`}
            type="password"
            className="field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            aria-invalid={!!error}
          />
        </div>
        {error && (
          <p id={`${uid}-err`} role="alert" className="rounded-lg bg-bad-soft px-3 py-2 text-sm font-medium text-bad">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-primary w-full">Sign in</button>
      </form>

      <div className="mt-8 rounded-xl border border-line bg-paper p-4">
        <p className="text-sm font-semibold">Demo accounts</p>
        <p className="mt-1 text-sm text-mute">Choose one to fill in the sign-in form.</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <button type="button" className="btn btn-quiet btn-sm flex-col !items-start !py-2 text-left" onClick={() => fill(0)}>
            <span>Student</span>
            <span className="font-mono text-xs font-normal">student@nesara.demo</span>
          </button>
          <button type="button" className="btn btn-quiet btn-sm flex-col !items-start !py-2 text-left" onClick={() => fill(1)}>
            <span>Staff</span>
            <span className="font-mono text-xs font-normal">staff@nesara.demo</span>
          </button>
        </div>
        <p className="mt-3 text-xs text-mute">Both use the password <span className="font-mono">demo123</span>.</p>
      </div>
    </div>
  );
}