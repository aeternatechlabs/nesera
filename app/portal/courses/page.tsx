import type { Metadata } from "next";
import { CoursesBrowser } from "@/components/portal/CoursesBrowser";
import { COURSES } from "@/lib/courses";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <>
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Courses</h1>
      <p className="mt-2 mb-8 text-lg text-mute">
        {COURSES.length} courses. Open one to see the full curriculum, batches and trainers.
      </p>
      <CoursesBrowser />
      <p className="mt-6 text-sm text-mute">Demo data: durations, hours and batch timings are samples.</p>
    </>
  );
}