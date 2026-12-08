/**
 * SAMPLE faculty and batch timings, for demo purposes only.
 * Replace with the institute's real trainers and timetable.
 */

export type Faculty = { id: string; name: string; area: string };

export const FACULTY: Faculty[] = [
  { id: "f1", name: "Ravi Kumar", area: "Accounts and ERP" },
  { id: "f2", name: "Meghana S", area: "Office, Excel and data" },
  { id: "f3", name: "Prakash Gowda", area: "Programming" },
  { id: "f4", name: "Divya Nayak", area: "Design and drafting" },
  { id: "f5", name: "Sunitha M", area: "Language and typing" },
];

export const facultyById = (id: string) => FACULTY.find((f) => f.id === id);

/** 1 = Monday … 6 = Saturday */
export type Day = 1 | 2 | 3 | 4 | 5 | 6;

export type Batch = {
  id: string;
  course: string;
  label: string;
  days: Day[];
  start: string;
  end: string;
  faculty: string;
};

const MWF: Day[] = [1, 3, 5];
const TTS: Day[] = [2, 4, 6];
const MF: Day[] = [1, 2, 3, 4, 5];
const MS: Day[] = [1, 2, 3, 4, 5, 6];

export const BATCHES: Batch[] = [
  { id: "b-basic", course: "basic-computer", label: "Morning", days: TTS, start: "09:00", end: "10:00", faculty: "f2" },
  { id: "b-msoffice", course: "ms-office", label: "Morning", days: MWF, start: "09:00", end: "10:30", faculty: "f2" },
  { id: "b-excel", course: "advance-excel", label: "Late morning", days: MF, start: "11:45", end: "13:15", faculty: "f2" },
  { id: "b-pgdca", course: "pgdca", label: "Afternoon", days: MF, start: "14:30", end: "16:30", faculty: "f2" },
  { id: "b-powerbi", course: "power-bi", label: "Evening", days: [2, 4], start: "18:30", end: "20:00", faculty: "f2" },

  { id: "b-tally-am", course: "tally-gst", label: "Morning", days: MF, start: "10:00", end: "11:30", faculty: "f1" },
  { id: "b-tally-pm", course: "tally-gst", label: "Evening", days: MWF, start: "18:00", end: "19:30", faculty: "f1" },
  { id: "b-sap", course: "sap-fico", label: "Evening", days: TTS, start: "17:00", end: "19:00", faculty: "f1" },

  { id: "b-cpp", course: "c-cpp", label: "Morning", days: MWF, start: "10:00", end: "11:30", faculty: "f3" },
  { id: "b-java", course: "java", label: "Morning", days: TTS, start: "10:00", end: "11:30", faculty: "f3" },
  { id: "b-dca", course: "dca", label: "Midday", days: MF, start: "12:00", end: "13:30", faculty: "f3" },
  { id: "b-html", course: "html", label: "Afternoon", days: [2, 4], start: "15:00", end: "16:30", faculty: "f3" },
  { id: "b-python", course: "python", label: "Evening", days: MWF, start: "17:30", end: "19:00", faculty: "f3" },

  { id: "b-photoshop", course: "photoshop", label: "Late morning", days: MWF, start: "11:00", end: "12:30", faculty: "f4" },
  { id: "b-corel", course: "coreldraw", label: "Late morning", days: TTS, start: "11:00", end: "12:30", faculty: "f4" },
  { id: "b-illustrator", course: "illustrator", label: "Evening", days: MWF, start: "17:00", end: "18:30", faculty: "f4" },
  { id: "b-autocad", course: "autocad", label: "Evening", days: TTS, start: "17:00", end: "18:30", faculty: "f4" },

  { id: "b-spoken-am", course: "spoken-english", label: "Early morning", days: MS, start: "08:00", end: "09:00", faculty: "f5" },
  { id: "b-spoken-pm", course: "spoken-english", label: "Evening", days: MF, start: "19:00", end: "20:00", faculty: "f5" },
];

export const DAY_SHORT: Record<number, string> = {
  0: "Sun", 1: "Mon", 2: "Tue", 3: "Wed", 4: "Thu", 5: "Fri", 6: "Sat",
};

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export const fmtRange = (start: string, end: string) => `${start} – ${end}`;

export const daysLabel = (days: Day[]) => days.map((d) => DAY_SHORT[d]).join(", ");

export const batchById = (id: string) => BATCHES.find((b) => b.id === id);

export const batchesForCourse = (slug: string) => BATCHES.filter((b) => b.course === slug);

export type SpecialEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  dayOffset: number;
  note?: string;
};

export const SPECIAL_EVENTS: SpecialEvent[] = [];
