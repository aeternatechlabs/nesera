"use client";

import Link from "next/link";
import { ACCOUNTS, COST_CENTERS, type AccountType, type Doc } from "@/lib/fico/engine";

export function ScreenHeader({ code, title, children }: { code: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="mb-6">
      <h2 className="flex flex-wrap items-baseline gap-3 font-display text-2xl font-bold">
        <span className="rounded-md bg-navy px-2 py-0.5 font-mono text-base font-medium text-white">{code}</span>
        {title}
      </h2>
      {children && <p className="mt-2 max-w-2xl text-mute">{children}</p>}
    </header>
  );
}

export function ConceptNote({ title = "How this works in SAP", children }: { title?: string; children: React.ReactNode }) {
  return (
    <details className="mt-6 rounded-xl border border-line bg-sky-soft/60 px-5 py-3">
      <summary className="cursor-pointer text-sm font-semibold text-navy">{title}</summary>
      <div className="mt-2 space-y-2 text-[0.9375rem]">{children}</div>
    </details>
  );
}

export function PostedBanner({ doc, onDismiss }: { doc: Doc; onDismiss?: () => void }) {
  return (
    <div role="status" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-good/30 bg-good-soft px-4 py-3">
      <p className="font-semibold text-good">
        Document <span className="font-mono tnum">{doc.no}</span> posted.
      </p>
      <div className="flex gap-2">
        <Link href="/fico/fb03" className="btn btn-sm btn-quiet">View in FB03</Link>
        {onDismiss && (
          <button type="button" className="btn btn-sm btn-quiet" onClick={onDismiss}>Dismiss</button>
        )}
      </div>
    </div>
  );
}

export function ErrorList({ errors }: { errors: string[] }) {
  if (!errors.length) return null;
  return (
    <div role="alert" className="mb-6 rounded-xl border border-bad/30 bg-bad-soft px-4 py-3 text-sm text-bad">
      <p className="font-semibold">The document was not posted.</p>
      <ul className="mt-1 list-disc space-y-0.5 pl-5">
        {errors.map((e) => <li key={e}>{e}</li>)}
      </ul>
    </div>
  );
}

const GROUPS: { type: AccountType; label: string }[] = [
  { type: "asset", label: "Assets" },
  { type: "liability", label: "Liabilities" },
  { type: "equity", label: "Equity" },
  { type: "revenue", label: "Revenue" },
  { type: "expense", label: "Expenses" },
];

export function AccountOptions({ types, skipRecon = false }: { types?: AccountType[]; skipRecon?: boolean }) {
  return (
    <>
      <option value="">Choose account</option>
      {GROUPS.filter((g) => !types || types.includes(g.type)).map((g) => (
        <optgroup key={g.type} label={g.label}>
          {ACCOUNTS.filter((a) => a.type === g.type && !(skipRecon && a.recon)).map((a) => (
            <option key={a.no} value={a.no}>{a.no} · {a.name}</option>
          ))}
        </optgroup>
      ))}
    </>
  );
}

export function CostCenterOptions() {
  return (
    <>
      {COST_CENTERS.map((c) => (
        <option key={c.id} value={c.id}>{c.id} · {c.name}</option>
      ))}
    </>
  );
}
