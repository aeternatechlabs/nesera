"use client";

import { useState } from "react";
import Link from "next/link";
import { DEMO_ENROLLMENTS, useSession } from "@/lib/auth";
import { COURSES } from "@/lib/courses";
import { DAY_SHORT, facultyById, fmtRange } from "@/lib/schedule";
import { addDays, durationLabel, fmtShortDate, occurrencesOn, sameDay, startOfDay, weekStart } from "@/lib/timetable";

export function CalendarView() {
  const session = useSession();
  const isStudent = session?.role === "student";
  const myBatches = new Set(isStudent ? DEMO_ENROLLMENTS.map((e) => e.batch) : []);

  const today = startOfDay(new Date());
  const [weekOffset, setWeekOffset] = useState(0);
  const [scope, setScope] = useState<"mine" | "all">(isStudent ? "mine" : "all");
  const [course, setCourse] = useState("all");
  const [selected, setSelected] = useState(today);

  const monday = addDays(weekStart(today), weekOffset * 7);
  const days = Array.from({ length: 6 }, (_, i) => addDays(monday, i));

  const filter = (b: { id: string; course: string }) =>
    (scope === "all" || myBatches.has(b.id)) && (course === "all" || b.course === course);

  const forDay = (d: Date) => occurrencesOn(d, today, filter);
  const selectedInWeek = days.find((d) => sameDay(d, selected)) ?? days[0];
  const rangeLabel = `${fmtShortDate(days[0])} – ${fmtShortDate(days[5])}`;

  return (
    <>
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex items-center gap-2" role="group" aria-label="Choose week">
          <button type="button" className="btn btn-quiet btn-sm" onClick={() => setWeekOffset((w) => w - 1)} aria-label="Previous week">←</button>
          <p className="min-w-40 text-center font-display text-lg font-bold tnum" aria-live="polite">{rangeLabel}</p>
          <button type="button" className="btn btn-quiet btn-sm" onClick={() => setWeekOffset((w) => w + 1)} aria-label="Next week">→</button>
          {weekOffset !== 0 && (
            <button type="button" className="btn btn-sm text-blue underline" onClick={() => { setWeekOffset(0); setSelected(today); }}>
              This week
            </button>
          )}
        </div>

        {isStudent && (
          <div role="group" aria-label="Which classes" className="flex rounded-lg border-[1.5px] border-navy p-0.5">
            {(["mine", "all"] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={scope === s}
                onClick={() => setScope(s)}
                className={`rounded-md px-3.5 py-1.5 text-sm font-semibold ${scope === s ? "bg-navy text-white" : "text-navy"}`}
              >
                {s === "mine" ? "My classes" : "All classes"}
              </button>
            ))}
          </div>
        )}

        {(scope === "all" || !isStudent) && (
          <div>
            <label htmlFor="cal-course" className="sr-only">Filter by course</label>
            <select id="cal-course" className="field !w-auto" value={course} onChange={(e) => setCourse(e.target.value)}>
              <option value="all">All courses</option>
              {COURSES.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
            </select>
          </div>
        )}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {days.map((d) => {
          const isToday = sameDay(d, today);
          const isSel = sameDay(d, selectedInWeek);
          const count = forDay(d).length;
          return (
            <button
              key={d.toISOString()}
              type="button"
              onClick={() => setSelected(d)}
              className={`rounded-xl border p-3 text-left transition-colors ${isSel ? "border-navy bg-navy text-white" : "border-line bg-white hover:border-blue"}`}
            >
              <p className="text-xs font-semibold">{DAY_SHORT[d.getDay()]}</p>
              <p className={`font-display text-xl font-bold tnum ${isToday && !isSel ? "text-sun-deep" : ""}`}>{d.getDate()}</p>
              {count > 0 && (
                <p className={`mt-1 text-xs ${isSel ? "text-sky-soft" : "text-mute"}`}>{count} class{count !== 1 ? "es" : ""}</p>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        <h2 className="font-display text-xl font-bold">
          {DAY_SHORT[selectedInWeek.getDay()]}, {fmtShortDate(selectedInWeek)}
          {sameDay(selectedInWeek, today) && <span className="ml-2 text-sm font-normal text-sun-deep">Today</span>}
        </h2>
        {(() => {
          const list = forDay(selectedInWeek);
          if (!list.length) return <p className="mt-4 text-mute">No classes scheduled.</p>;
          return (
            <ul className="panel mt-4 divide-y divide-line">
              {list.map((o) => {
                const faculty = o.faculty ? facultyById(o.faculty) : undefined;
                return (
                  <li key={o.key} className="flex items-center gap-4 px-5 py-4">
                    <div className="w-24 shrink-0 font-mono text-sm tnum text-mute">{fmtRange(o.start, o.end)}</div>
                    <div className="flex-1">
                      <p className="font-semibold">{o.title}</p>
                      <p className="text-sm text-mute">
                        {durationLabel(o.start, o.end)}
                        {faculty ? ` · ${faculty.name}` : ""}
                        {o.note ? ` · ${o.note}` : ""}
                      </p>
                    </div>
                    {o.course && (
                      <Link href={`/portal/courses/${o.course}`} className="btn btn-quiet btn-sm shrink-0">Details</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          );
        })()}
      </div>
    </>
  );
}
