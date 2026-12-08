import type { Metadata } from "next";
import { CalendarView } from "@/components/portal/CalendarView";

export const metadata: Metadata = { title: "Calendar" };

export default function CalendarPage() {
  return (
    <>
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Class calendar</h1>
      <p className="mt-2 mb-8 text-lg text-mute">When each class runs, how long it lasts and who teaches it.</p>
      <CalendarView />
    </>
  );
}