"use client";

import { useSyncExternalStore } from "react";
import { createLocalStore } from "./local-store";

export type Role = "student" | "staff";

export type Session = {
  email: string;
  name: string;
  role: Role;
  studentId?: string;
};

type Account = Session & { password: string };

/** Demo accounts. Shown on the login page on purpose. */
export const DEMO_ACCOUNTS: Account[] = [
  {
    email: "student@nesara.demo",
    password: "demo123",
    name: "Ananya R",
    role: "student",
    studentId: "NCE-2026-0142",
  },
  {
    email: "staff@nesara.demo",
    password: "demo123",
    name: "Front desk",
    role: "staff",
  },
];

export type Enrollment = { course: string; batch: string; progress: number };

/** Sample enrolment for the demo student. */
export const DEMO_ENROLLMENTS: Enrollment[] = [
  { course: "tally-gst", batch: "b-tally-pm", progress: 0.58 },
  { course: "spoken-english", batch: "b-spoken-pm", progress: 0.35 },
];

const sessionStore = createLocalStore<Session | null>("nesara.session", null);

export function useSession(): Session | null {
  return useSyncExternalStore(sessionStore.subscribe, sessionStore.get, sessionStore.getServer);
}

export function signIn(email: string, password: string): Session | null {
  const found = DEMO_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password,
  );
  if (!found) return null;
  const { password: _pw, ...session } = found;
  void _pw;
  sessionStore.set(session);
  return session;
}

export function signOut() {
  sessionStore.set(null);
}