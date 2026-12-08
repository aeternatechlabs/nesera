import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <section className="flex flex-col justify-between gap-10 bg-navy px-6 py-10 text-white sm:px-12 lg:py-14">
        <Link href="/" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-sky-soft hover:text-white">
          <span aria-hidden="true">←</span> Back to website
        </Link>
        <div>
          <div className="mb-8">
            <p lang="kn" className="font-kannada text-7xl font-extrabold leading-none text-white">
              {BRAND.kannada}
            </p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-sky-soft">
              {BRAND.name}
            </p>
          </div>
          <h1 className="font-display mt-8 text-4xl font-bold tracking-tight sm:text-5xl">Student portal</h1>
          <p className="mt-4 max-w-md text-lg text-sky-soft">
            Your courses, curriculum and class timetable, all in one place.
          </p>
        </div>
        <p className="text-sm text-sky-soft">{BRAND.tagline}</p>
      </section>

      <section className="flex items-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <h2 className="font-display text-3xl font-bold tracking-tight">Sign in</h2>
          <p className="mt-2 mb-8 text-mute">Use your student or staff account.</p>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}