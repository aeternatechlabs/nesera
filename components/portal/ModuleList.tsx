"use client";

import { DEMO_ENROLLMENTS, useSession } from "@/lib/auth";
import type { Course } from "@/lib/courses";

/** Expandable module list. Shows tick marks for modules a signed-in student has completed. */
export function ModuleList({ course, openFirst = false }: { course: Course; openFirst?: boolean }) {
  const session = useSession();
  const enrol = session?.role === "student" ? DEMO_ENROLLMENTS.find((e) => e.course === course.slug) : undefined;
  const completed = enrol ? Math.round(enrol.progress * course.modules.length) : 0;

  return (
    <ol className="panel divide-y divide-line overflow-hidden">
      {course.modules.map((mod, i) => {
        const isDone = i < completed;
        const isCurrent = enrol && i === completed;
        return (
          <li key={mod.title}>
            <details open={openFirst && i === completed}>
              <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 hover:bg-navy-soft/50 [&::-webkit-details-marker]:hidden">
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold ${
                    isDone ? "bg-good text-white" : isCurrent ? "bg-sun text-ink" : "bg-navy-soft text-navy"
                  }`}
                  aria-hidden="true"
                >
                  {isDone ? "✓" : i + 1}
                </span>
                <span className="flex-1">
                  <span className="block font-semibold">{mod.title}</span>
                  <span className="block text-sm text-mute">
                    {mod.hours} hours
                    {isDone && <span className="font-semibold text-good"> · Completed</span>}
                    {isCurrent && <span className="font-semibold text-sun-deep"> · In progress</span>}
                  </span>
                </span>
                <span className="text-mute" aria-hidden="true">▾</span>
              </summary>
              <ul className="space-y-1.5 border-t border-line bg-paper/60 px-5 py-4 pl-[4.25rem] text-[0.9375rem]">
                {mod.topics.map((t) => (
                  <li key={t} className="list-disc">{t}</li>
                ))}
              </ul>
            </details>
          </li>
        );
      })}
    </ol>
  );
}