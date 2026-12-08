"use client";

import Link from "next/link";
import { useSession, DEMO_ENROLLMENTS } from "@/lib/auth";
import { courseBySlug } from "@/lib/courses";
import { batchById, facultyById, fmtRange, daysLabel } from "@/lib/schedule";
import { durationLabel, fmtLongDate, nextOccurrence, occurrencesOn, startOfDay } from "@/lib/timetable";
import { useEnquiries } from "@/lib/enquiries";

const NOTICES = [
  { id: "n1", title: "Tally mock test this week", body: "Revise vouchers and GST entries. Practise in the lab any day before the test." },
  { id: "n2", title: "Open demo class for new admissions", body: "Invite a friend. It is a free class, no booking needed." },
  { id: "n3", title: "Certificates", body: "Certificates of completion are issued when a course is finished and the final practical is done." },
];

export function Dashboard() {
  const session = useSession();
  if (!session) return null;
  return session.role === "student" ? <StudentHome name={session.name} /> : <StaffHome name={session.name} />;
}

function PageTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-8">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      {sub && <p className="mt-2 text-lg text-mute">{sub}</p>}
    </div>
  );
}

function StudentHome({ name }: { name: string }) {
  const now = new Date();
  const today = startOfDay(now);
  const myBatches = new Set(DEMO_ENROLLMENTS.map((e) => e.batch));
  const next = nextOccurrence(now, (b) => myBatches.has(b.id));
  const todays = occurrencesOn(today, today, (b) => myBatches.has(b.id));

  return (
    <>
      <PageTitle title={`Welcome back, ${name.split(" ")[0]}`} sub={fmtLongDate(now)} />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="panel p-6" aria-labelledby="next-class">
          <h2 id="next-class" className="text-sm font-semibold text-mute">Your next class</h2>
          {next ? (
            <>
              <p className="font-display mt-2 text-3xl font-bold text-navy">{next.occurrence.title}</p>
              <p className="mt-1 text-lg">
                {next.inProgress ? "Happening now · " : ""}
                {fmtLongDate(next.date)}, {fmtRange(next.occurrence.start, next.occurrence.end)}
              </p>
              <p className="mt-1 text-mute">
                with {facultyById(next.occurrence.faculty ?? "")?.name} · {durationLabel(next.occurrence.start, next.occurrence.end)}
              </p>
            </>
          ) : (
            <p className="mt-2 text-lg">No upcoming classes in the next two weeks.</p>
          )}
          <Link href="/portal/calendar" className="btn btn-quiet btn-sm mt-5">Open calendar</Link>
        </section>

        <section className="panel p-6" aria-labelledby="today">
          <h2 id="today" className="text-sm font-semibold text-mute">Today</h2>
          {todays.length ? (
            <ul className="mt-3 space-y-3">
              {todays.map((o) => (
                <li key={o.key} className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold">{o.title}</p>
                    <p className="text-sm text-mute">{fmtRange(o.start, o.end)}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-mute">No classes today.</p>
          )}
        </section>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DEMO_ENROLLMENTS.map((en) => {
          const course = courseBySlug(en.course);
          const batch = batchById(en.batch);
          if (!course || !batch) return null;
          const pct = Math.round(en.progress * 100);
          return (
            <Link key={en.course} href={`/portal/courses/${en.course}`} className="panel block p-5 hover:border-blue transition-colors">
              <p className="text-sm text-mute">Enrolled</p>
              <p className="font-display mt-1 text-lg font-bold text-navy">{course.title}</p>
              <p className="mt-1 text-sm text-mute">{batch.label} · {daysLabel(batch.days)} · {fmtRange(batch.start, batch.end)}</p>
              <div className="mt-3 h-2 rounded-full bg-navy-soft">
                <div className="h-2 rounded-full bg-sun transition-all" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-1 text-xs text-mute tnum">{pct}% complete</p>
            </Link>
          );
        })}

      </div>

      <section className="mt-10" aria-labelledby="notices">
        <h2 id="notices" className="font-display text-xl font-bold">Notices</h2>
        <ul className="mt-4 space-y-3">
          {NOTICES.map((n) => (
            <li key={n.id} className="panel p-4">
              <p className="font-semibold">{n.title}</p>
              <p className="mt-1 text-sm text-mute">{n.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function StaffHome({ name }: { name: string }) {
  const now = new Date();
  const enquiries = useEnquiries();
  const newCount = enquiries.filter((q) => q.status === "new").length;

  return (
    <>
      <PageTitle title={`Hello, ${name.split(" ")[0]}`} sub={fmtLongDate(now)} />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/portal/enquiries" className="panel block p-5 hover:border-blue transition-colors">
          <p className="text-sm text-mute">Enquiries inbox</p>
          <p className="font-display mt-1 text-3xl font-bold text-navy tnum">{newCount}</p>
          <p className="mt-1 text-sm text-mute">new {newCount === 1 ? "enquiry" : "enquiries"}</p>
        </Link>
        <Link href="/portal/courses" className="panel block p-5 hover:border-blue transition-colors">
          <p className="text-sm text-mute">Courses</p>
          <p className="font-display mt-1 text-lg font-bold text-navy">Browse all courses</p>
        </Link>
        <Link href="/portal/calendar" className="panel block p-5 hover:border-blue transition-colors">
          <p className="text-sm text-mute">Calendar</p>
          <p className="font-display mt-1 text-lg font-bold text-navy">View timetable</p>
        </Link>
      </div>

      <section className="mt-10" aria-labelledby="notices">
        <h2 id="notices" className="font-display text-xl font-bold">Notices</h2>
        <ul className="mt-4 space-y-3">
          {NOTICES.map((n) => (
            <li key={n.id} className="panel p-4">
              <p className="font-semibold">{n.title}</p>
              <p className="mt-1 text-sm text-mute">{n.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
