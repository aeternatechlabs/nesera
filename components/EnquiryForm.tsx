"use client";

import { useId, useState } from "react";
import { COURSES } from "@/lib/courses";
import { addEnquiry, isValidIndianMobile, type Enquiry } from "@/lib/enquiries";

const TIMES: Enquiry["time"][] = ["Morning", "Afternoon", "Evening", "Any time"];

type Errors = Partial<Record<"name" | "phone", string>>;

export function EnquiryForm({
  defaultName = "",
  compact = false,
  onSubmitted,
}: {
  defaultName?: string;
  compact?: boolean;
  onSubmitted?: (q: Enquiry) => void;
}) {
  const uid = useId();
  const [name, setName] = useState(defaultName);
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("not-sure");
  const [time, setTime] = useState<Enquiry["time"]>("Any time");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Enquiry | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Enter your name.";
    if (!isValidIndianMobile(phone)) next.phone = "Enter a 10-digit mobile number that starts with 6, 7, 8 or 9.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const q = addEnquiry({ name: name.trim(), phone: phone.replace(/[\s-]/g, ""), course, time, message: message.trim() });
    setSent(q);
    onSubmitted?.(q);
  }

  if (sent) {
    return (
      <div role="status" className="panel p-6 sm:p-8">
        <p className="font-display text-2xl font-bold text-navy">Thank you, {sent.name.split(" ")[0]}.</p>
        <p className="mt-2 text-mute">
          We have your enquiry. Our team will call you on <strong className="text-ink tnum">{sent.phone}</strong>
          {sent.time !== "Any time" ? ` in the ${sent.time.toLowerCase()}` : ""}.
        </p>
        <p className="mt-4 rounded-lg bg-sky-soft p-3 text-sm text-ink">
          Demo note: this enquiry is saved in this browser only. Sign in as staff to see it in the inbox.
        </p>
        <button
          type="button"
          className="btn btn-quiet mt-6"
          onClick={() => { setSent(null); setPhone(""); setMessage(""); }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={compact ? "space-y-4" : "panel space-y-5 p-6 sm:p-8"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`${uid}-name`}>Your name</label>
          <input
            id={`${uid}-name`}
            className="field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
          />
          {errors.name && <p id={`${uid}-name-err`} className="error-text">{errors.name}</p>}
        </div>
        <div>
          <label className="label" htmlFor={`${uid}-phone`}>Mobile number</label>
          <input
            id={`${uid}-phone`}
            type="tel"
            className="field"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
          />
          {errors.phone && <p id={`${uid}-phone-err`} className="error-text">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`${uid}-course`}>Interested in</label>
          <select id={`${uid}-course`} className="field" value={course} onChange={(e) => setCourse(e.target.value)}>
            <option value="not-sure">Not sure yet</option>
            {COURSES.map((c) => (
              <option key={c.slug} value={c.slug}>{c.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor={`${uid}-time`}>Best time to call</label>
          <select id={`${uid}-time`} className="field" value={time} onChange={(e) => setTime(e.target.value as Enquiry["time"])}>
            {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="label" htmlFor={`${uid}-msg`}>Message <span className="text-mute font-normal">(optional)</span></label>
        <textarea
          id={`${uid}-msg`}
          className="field min-h-[6rem] resize-y"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary w-full">Send enquiry</button>
    </form>
  );
}
