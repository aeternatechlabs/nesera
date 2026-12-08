import type { Metadata } from "next";
import { EnquiryPage } from "@/components/portal/EnquiryPage";

export const metadata: Metadata = { title: "Enquiry" };

export default function Page() {
  return (
    <>
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Enquiries</h1>
      <p className="mt-2 mb-8 text-lg text-mute">Questions about courses, batches and admissions.</p>
      <EnquiryPage />
    </>
  );
}