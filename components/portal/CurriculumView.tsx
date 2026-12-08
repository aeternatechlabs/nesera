"use client";

import Link from "next/link";
import { DEMO_ENROLLMENTS, useSession } from "@/lib/auth";
import { courseBySlug } from "@/lib/courses";
import { batchById, daysLabel, facultyById, fmtRange } from "@/lib/schedule";
import { ModuleList } from "./ModuleList";

export function CurriculumView() {
  const session = useSession();
  if (!session) return null;

  if (session.role !== "student") {
    return (
      <div className="panel p-6">
        <p className="font-semibold">This page shows a student’s enrolled courses.</p>
        <p className="mt-1 text-mute">Staff can browse every curriculum from the course list.</p>
        <Link href="/portal/courses" className="btn btn-navy btn-sm mt-4">Browse courses</Link>
      </div>
    );
  }

  return (
    <div className="space-y-14">
      {DEMO_ENROLLMENTS.map((en) => {
        const course = courseBySlug(en.course)!;
        const batch = batchById(en.batch)!;
        const done = Math.round(en.progress * course.modules.length);
        const hoursDone = course.modules.slice(0, done).reduce((s, m) => s + m.hours, 0);
        return (
          <section key={en.course} aria-labelledby={`c-${en.course}`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id={`c-${en.course}`} className="font-display text-2xl font-bold text-navy">{course.title}</h2>
                <p className="mt-1 text-mute">
                  {batch.label} batch, {daysLabel(batch.days)}, {fmtRange(batch.start, batch.end)} with{" "}
                  {facultyById(batch.faculty)?.name}
                </p>
              </div>
              <p className="text-sm text-mute">
                <span className="font-semibold text-ink tnum">{done}</span> of {course.modules.length} modules done ·{" "}
                <span className="font-semibold text-ink tnum">{hoursDone}</span> of {course.totalHours} hours
              </p>
            </div>
            <div className="mt-4">
              <ModuleList course={course} openFirst />
            </div>
          </section>
        );
      })}
      <p className="text-sm text-mute">Demo data: progress shown is a sample for the demo student.</p>
    </div>
  );
}