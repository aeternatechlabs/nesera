"use client";

import { useSyncExternalStore } from "react";
import { createLocalStore } from "./local-store";

export type EnquiryStatus = "new" | "contacted" | "enrolled";

export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  course: string; // course slug or "not-sure"
  time: "Morning" | "Afternoon" | "Evening" | "Any time";
  message: string;
  createdAt: string; // ISO
  status: EnquiryStatus;
};

const SEED: Enquiry[] = [
  {
    id: "q-seed-1",
    name: "Kavya Reddy",
    phone: "9845012345",
    course: "tally-gst",
    time: "Evening",
    message: "I work till 5. Is there an evening Tally batch?",
    createdAt: "2026-12-04T10:20:00.000Z",
    status: "contacted",
  },
  {
    id: "q-seed-2",
    name: "Mohammed Irfan",
    phone: "9740098765",
    course: "sap-fico",
    time: "Evening",
    message: "",
    createdAt: "2026-12-05T15:05:00.000Z",
    status: "new",
  },
  {
    id: "q-seed-3",
    name: "Lakshmi N",
    phone: "9886611223",
    course: "spoken-english",
    time: "Morning",
    message: "For my son, he just finished SSLC.",
    createdAt: "2026-12-06T08:40:00.000Z",
    status: "new",
  },
];

const store = createLocalStore<Enquiry[]>("nesara.enquiries", SEED);

export function useEnquiries(): Enquiry[] {
  return useSyncExternalStore(store.subscribe, store.get, store.getServer);
}

export function addEnquiry(input: Omit<Enquiry, "id" | "createdAt" | "status">): Enquiry {
  const enquiry: Enquiry = {
    ...input,
    id: `q-${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  store.update((list) => [enquiry, ...list]);
  return enquiry;
}

export function setEnquiryStatus(id: string, status: EnquiryStatus) {
  store.update((list) => list.map((q) => (q.id === id ? { ...q, status } : q)));
}

export function isValidIndianMobile(value: string) {
  return /^[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ""));
}