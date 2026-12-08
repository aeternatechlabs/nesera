"use client";

import { useState } from "react";
import { useSession } from "@/lib/auth";
import { courseBySlug } from "@/lib/courses";
import { setEnquiryStatus, useEnquiries, type EnquiryStatus } from "@/lib/enquiries";
import { EnquiryForm } from "@/components/EnquiryForm";
import { BRAND } from "@/lib/brand";

const STATUS_LABEL: Record<EnquiryStatus, string> = { new: "New", contacted: "Called back", enrolled: "Enrolled" };

export function EnquiryPage() {
  const session = useSession();
  if (!session) return null;
  return session.role === "staff" ? <Inbox /> : <StudentEnquiry name={session.name} />;
}

function StudentEnquiry({ name }: { name: string }) {
  return (
    <div className="max-w-2xl">
      <div className="panel p-6 sm:p-8 mb-6 bg-sky-soft border-sky-soft">
        <p className="text-mute">
          Want to join another course, change your batch or ask about fees? Send an enquiry and the front desk will call you back.
        </p>
        <p className="mt-2 text-mute">
          Prefer to talk now? Call{" "}
          <a href={BRAND.telUrl} className="font-semibold text-navy underline underline-offset-2">{BRAND.phoneDisplay}</a> or{" "}
          <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline underline-offset-2">message on WhatsApp</a>.
        </p>
      </div>
      <EnquiryForm defaultName={name} />
    </div>
  );
}

function Inbox() {
  const enquiries = useEnquiries();
  const [filter, setFilter] = useState<EnquiryStatus | "all">("all");
  const rows = enquiries.filter((q) => filter === "all" || q.status === filter);
  const counts = {
    all: enquiries.length,
    new: enquiries.filter((q) => q.status === "new").length,
    contacted: enquiries.filter((q) => q.status === "contacted").length,
    enrolled: enquiries.filter((q) => q.status === "enrolled").length,
  };

  return (
    <>
      <div role="group" aria-label="Filter enquiries" className="flex flex-wrap gap-2">
        {(["all", "new", "contacted", "enrolled"] as const).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border-[1.5px] px-4 py-2 text-sm font-semibold ${filter === f ? "border-navy bg-navy text-white" : "border-[#b9bed3] bg-white hover:border-blue"}`}
          >
            {f === "all" ? "All" : STATUS_LABEL[f]} <span className="tnum opacity-80">({counts[f]})</span>
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <p className="panel mt-6 p-6 text-mute">No enquiries here yet.</p>
      ) : (
        <div className="panel mt-6 overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Received</th>
                <th>Name and phone</th>
                <th>Interested in</th>
                <th>Call time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((q) => {
                const course = courseBySlug(q.course);
                return (
                  <tr key={q.id}>
                    <td className="whitespace-nowrap tnum text-sm text-mute">
                      {new Date(q.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                    </td>
                    <td>
                      <p className="font-semibold">{q.name}</p>
                      <p className="font-mono text-sm tnum">{q.phone}</p>
                    </td>
                    <td>{course ? course.title : "Not sure"}</td>
                    <td>{q.time}</td>
                    <td>
                      <select
                        className="field !w-auto text-sm"
                        value={q.status}
                        onChange={(e) => setEnquiryStatus(q.id, e.target.value as EnquiryStatus)}
                      >
                        {(["new", "contacted", "enrolled"] as EnquiryStatus[]).map((s) => (
                          <option key={s} value={s}>{STATUS_LABEL[s]}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
