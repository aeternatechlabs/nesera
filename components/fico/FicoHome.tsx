"use client";

import Link from "next/link";
import { AP_ACCOUNT, AR_ACCOUNT, BANK_ACCOUNT, DOC_TYPE_LABEL, fmt, fmtDate, statements, trialBalance } from "@/lib/fico/engine";
import { useLedger } from "@/lib/fico/store";

export function FicoHome() {
  const { docs } = useLedger();
  const tb = trialBalance(docs);
  const s = statements(docs);
  const bal = (no: string) => tb.find((b) => b.account.no === no)?.balance ?? 0;
  const kpis = [
    { label: "Bank balance", value: bal(BANK_ACCOUNT), href: "/fico/fs10n" },
    { label: "Customers owe you", value: bal(AR_ACCOUNT), href: "/fico/fbl5n" },
    { label: "You owe vendors", value: -bal(AP_ACCOUNT), href: "/fico/fbl1n" },
    { label: s.profit >= 0 ? "Profit so far" : "Loss so far", value: Math.abs(s.profit), href: "/fico/f01" },
  ];
  const recent = [...docs].reverse().slice(0, 5);

  return (
    <>
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <Link key={k.label} href={k.href} className="panel block p-5 transition-colors hover:border-blue sm:p-6">
            <dt className="text-sm font-medium text-mute">{k.label}</dt>
            <dd className="mt-2 font-mono text-2xl font-semibold text-navy tnum sm:text-3xl">₹{fmt(k.value)}</dd>
          </Link>
        ))}
      </dl>

      <div className="mt-12">
        <section aria-labelledby="recent">
          <h2 id="recent" className="font-display text-2xl font-bold">Latest documents</h2>
          {recent.length === 0 ? (
            <p className="panel mt-5 p-6 text-mute">No documents posted yet.</p>
          ) : (
            <ul className="panel mt-5 divide-y divide-line">
              {recent.map((d) => (
                <li key={d.no} className="px-5 py-4">
                  <p className="flex items-center gap-2">
                    <span className="font-mono text-sm font-semibold tnum">{d.no}</span>
                    <span className="text-xs text-mute">{DOC_TYPE_LABEL[d.type]}</span>
                  </p>
                  <p className="mt-0.5 text-sm text-mute">{fmtDate(d.date)} · {d.text}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}