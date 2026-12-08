import type { Metadata } from "next";
import { CurriculumView } from "@/components/portal/CurriculumView";

export const metadata: Metadata = { title: "My curriculum" };

export default function CurriculumPage() {
  return (
    <>
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">My curriculum</h1>
      <p className="mt-2 mb-8 text-lg text-mute">Every module in your courses, and where you are in each.</p>
      <CurriculumView />
    </>
  );
}