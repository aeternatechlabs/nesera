"use client";

import { useState } from "react";
import Link from "next/link";
import { COURSES, TRACKS, type TrackId } from "@/lib/courses";
import { batchesForCourse } from "@/lib/schedule";
import { DEMO_ENROLLMENTS, useSession } from "@/lib/auth";

export function CoursesBrowser() {
  const [track, setTrack] = useState<TrackId | "all">("all");
  const session = useSession();
  const enrolled = new Set(session?.role === "student" ? DEMO_ENROLLMENTS.map((e) => e.course) : []);
  const visible = COURSES.filter((c) => track === "all" || c.track === track);

  return (
    <>
      <div role="group" aria-label="Filter by area" className="flex flex-wrap gap-2">
        {[{ id: "all" as const, title: "All courses" }, ...TRACKS].map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={track === t.id}
            onClick={() => setTrack(t.id)}
            className={`rounded-full border-[1.5px] px-4 py-2 text-sm font-semibold transition-colors ${
              track === t.id ? "border-navy bg-navy text-white" : "border-[#b9bed3] bg-white hover:border-blue"
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>

      <ul className="panel mt-6 divide-y divide-line overflow-hidden">
        {visible.map((c) => {
          const batches = batchesForCourse(c.slug).length;
          return (
            <li key={c.slug}>
              <Link
                href={`/portal/courses/${c.slug}`}
                className="grid gap-2 px-5 py-4 transition-colors hover:bg-navy-soft/50 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6"
              >
                <div>
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-lg font-bold text-navy">{c.title}</span>
                    {enrolled.has(c.slug) && <span className="chip chip-good">Enrolled</span>}
                  </p>
                  <p className="mt-0.5 text-sm text-mute">{c.summary}</p>
                </div>
                <p className="text-sm text-mute sm:text-right">
                  <span className="font-semibold text-ink">{c.duration}</span>
                  <br className="hidden sm:block" /> <span className="sm:hidden">· </span>
                  {c.totalHours} hours · {batches} {batches === 1 ? "batch" : "batches"}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}