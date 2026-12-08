"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { COMPANY, TCODES, resolveTcode } from "@/lib/fico/engine";
import { resetLedger } from "@/lib/fico/store";

export function FicoFrame({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [cmd, setCmd] = useState("");
  const [cmdError, setCmdError] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const current = pathname.split("/")[2] ?? "";

  function go(e: React.FormEvent) {
    e.preventDefault();
    const value = cmd.trim();
    if (!value) return;
    if (value === "/" || value.toLowerCase() === "home") {
      setCmdError("");
      setCmd("");
      router.push("/fico");
      return;
    }
    const hit = resolveTcode(value);
    if (!hit) {
      setCmdError(`Transaction code "${value.toUpperCase()}" does not exist in this lab. Try ${TCODES.slice(0, 4).map((t) => t.code).join(", ")}.`);
      return;
    }
    setCmdError("");
    setCmd("");
    router.push(`/fico/${hit.slug}`);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-2 pt-2">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">SAP FICO</h1>
          <p className="mt-1 text-sm text-mute">
            {COMPANY.code} · {COMPANY.name} · FY {COMPANY.fiscalYear}
          </p>
        </div>
      </div>
      <form onSubmit={go} className="mt-6 rounded-xl border border-line bg-navy px-5 py-4 sm:px-6" role="search" aria-label="Transaction code">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label htmlFor="tcode" className="shrink-0 text-sm font-semibold text-white">Transaction code</label>
          <input
            id="tcode"
            value={cmd}
            onChange={(e) => setCmd(e.target.value)}
            placeholder="Type a code such as FB50 and press Enter"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-invalid={!!cmdError}
            aria-describedby={cmdError ? "tcode-err" : undefined}
            className="field flex-1 font-mono uppercase placeholder:normal-case placeholder:font-sans"
          />
          <button type="submit" className="btn btn-primary shrink-0">Go</button>
        </div>
        {cmdError && (
          <p id="tcode-err" role="alert" className="mt-2 text-sm font-medium text-sun-bright">{cmdError}</p>
        )}
      </form>

      <nav aria-label="FICO screens" className="mt-5 flex flex-wrap gap-2">
        {TCODES.map((t) => (
          <Link
            key={t.slug}
            href={`/fico/${t.slug}`}
            className={`rounded-lg border px-3 py-1.5 text-sm font-mono font-semibold transition-colors ${
              current === t.slug
                ? "border-navy bg-navy text-white"
                : "border-line bg-white hover:border-blue"
            }`}
          >
            {t.code}
          </Link>
        ))}
      </nav>

      <div className="mt-8">{children}</div>

      <div className="mt-10 border-t border-line pt-6">
        {confirmReset ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-semibold">Reset all postings and start from initial data?</p>
            <button
              type="button"
              className="btn btn-sm btn-quiet text-bad"
              onClick={() => { resetLedger(); setConfirmReset(false); }}
            >
              Yes, reset
            </button>
            <button type="button" className="btn btn-sm btn-quiet" onClick={() => setConfirmReset(false)}>Cancel</button>
          </div>
        ) : (
          <button type="button" className="btn btn-sm btn-quiet text-mute" onClick={() => setConfirmReset(true)}>
            Reset data
          </button>
        )}
      </div>
    </div>
  );
}
