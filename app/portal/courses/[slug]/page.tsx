import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COURSES, courseBySlug, trackTitle } from "@/lib/courses";
import { batchesForCourse, daysLabel, facultyById, fmtRange } from "@/lib/schedule";
import { durationLabel } from "@/lib/timetable";
import { ModuleList } from "@/components/portal/ModuleList";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = courseBySlug(slug);
  return { title: course ? course.title : "Course" };
}

export default async function CoursePage({ params }: PageProps) {
  const { slug } = await params;
  const course = courseBySlug(slug);
  if (!course) notFound();
  const batches = batchesForCourse(course.slug);

  return (
    <>
      <Link href="/portal/courses" className="text-sm font-semibold text-blue hover:underline">
        ← All courses
      </Link>
      <header className="mt-4 max-w-3xl">
        <p className="text-sm font-semibold text-sun-deep">{trackTitle(course.track)}</p>
        <h1 className="font-display mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{course.title}</h1>
        <p className="mt-3 text-lg text-mute">{course.summary}</p>
      </header>

      <dl className="panel mt-8 grid grid-cols-2 gap-6 p-5 sm:grid-cols-3 sm:p-6">
        {[
          ["Duration", course.duration],
          ["Total hours", `${course.totalHours} hours`],
          ["Level", course.level],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm text-mute">{k}</dt>
            <dd className="font-display text-xl font-bold text-navy">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <section aria-labelledby="curriculum">
          <h2 id="curriculum" className="font-display text-2xl font-bold">Curriculum</h2>
          <p className="mt-1 mb-4 text-mute">{course.modules.length} modules. Open a module to see its topics.</p>
          <ModuleList course={course} openFirst />
        </section>

        <div className="space-y-8">
          <section aria-labelledby="outcomes">
            <h2 id="outcomes" className="font-display text-2xl font-bold">You will be able to</h2>
            <ul className="mt-3 space-y-2">
              {course.outcomes.map((o) => (
                <li key={o} className="flex gap-3">
                  <span className="mt-1.5 size-2.5 shrink-0 rounded-sm bg-sun" aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="batches">
            <h2 id="batches" className="font-display text-2xl font-bold">Batches</h2>
            {batches.length === 0 ? (
              <p className="mt-3 text-mute">No batches scheduled yet.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {batches.map((b) => {
                  const faculty = facultyById(b.faculty);
                  return (
                    <li key={b.id} className="panel p-4">
                      <p className="font-semibold">{b.label} batch</p>
                      <p className="text-sm">{daysLabel(b.days)}</p>
                      <p className="text-sm text-mute">
                        {fmtRange(b.start, b.end)} · {durationLabel(b.start, b.end)}
                        {faculty ? ` · ${faculty.name}` : ""}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
