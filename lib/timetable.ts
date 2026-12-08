import { BATCHES, SPECIAL_EVENTS, toMinutes, type Batch } from "./schedule";
import { courseBySlug } from "./courses";

export type Occurrence = {
  key: string;
  kind: "class" | "event";
  title: string;
  start: string;
  end: string;
  faculty?: string;
  batchId?: string;
  course?: string;
  note?: string;
};

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const addDays = (d: Date, n: number) => {
  const x = startOfDay(d);
  x.setDate(x.getDate() + n);
  return x;
};

export const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** Monday of the week containing d. */
export function weekStart(d: Date) {
  const x = startOfDay(d);
  const dow = x.getDay(); // 0 = Sunday
  x.setDate(x.getDate() - (dow === 0 ? 6 : dow - 1));
  return x;
}

export function occurrencesOn(date: Date, today: Date, filter?: (b: Batch) => boolean): Occurrence[] {
  const dow = date.getDay();
  const out: Occurrence[] = [];
  for (const b of BATCHES) {
    if (filter && !filter(b)) continue;
    if (!b.days.includes(dow as Batch["days"][number])) continue;
    const course = courseBySlug(b.course);
    out.push({
      key: `${b.id}-${date.toDateString()}`,
      kind: "class",
      title: course?.title.split(" — ")[0] ?? b.course,
      start: b.start,
      end: b.end,
      faculty: b.faculty,
      batchId: b.id,
      course: b.course,
      note: b.label,
    });
  }
  for (const e of SPECIAL_EVENTS) {
    if (sameDay(addDays(today, e.dayOffset), date)) {
      out.push({ key: `${e.id}-${date.toDateString()}`, kind: "event", title: e.title, start: e.start, end: e.end, note: e.note });
    }
  }
  return out.sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
}

export function nextOccurrence(now: Date, filter: (b: Batch) => boolean) {
  const today = startOfDay(now);
  const minutes = now.getHours() * 60 + now.getMinutes();
  for (let i = 0; i < 14; i++) {
    const date = addDays(today, i);
    const list = occurrencesOn(date, today, filter).filter((o) => o.kind === "class");
    const hit = list.find((o) => i > 0 || toMinutes(o.end) > minutes);
    if (hit) return { occurrence: hit, date, inProgress: i === 0 && toMinutes(hit.start) <= minutes };
  }
  return null;
}

export function fmtLongDate(d: Date) {
  return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
}

export function fmtShortDate(d: Date) {
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function durationLabel(start: string, end: string) {
  const mins = toMinutes(end) - toMinutes(start);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h && m) return `${h} h ${m} min`;
  if (h) return `${h} h`;
  return `${m} min`;
}