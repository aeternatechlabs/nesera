"use client";

import { useState } from "react";
import { fmt, fmtDate, isoToday, openItems, type Doc } from "@/lib/fico/engine";
import { settleOpenItem, useLedger } from "@/lib/fico/store";
import { ConceptNote, ErrorList, PostedBanner, ScreenHeader } from "./shared";

export function OpenItems({ kind }: { kind: "vendor" | "customer" }) {
  const isVendor = kind === "vendor";
  const ledger = useLedger();
  const [showCleared, setShowCleared] = useState(false);
  const [posted, setPosted] = useState<Doc | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const items = openItems(ledger.docs, isVendor ? "AP" : "AR", showCleared);
  const openTotal = items.filter((i) => i.open).reduce((s, i) => s + i.paise, 0);

  function settle(docNo: string, lineIndex: number) {
    const result = settleOpenItem({ docNo, lineIndex }, isoToday());
    if (!result.ok) { setErrors(result.errors); return; }
    setErrors([]);
    setPosted(result.doc);
  }

  return (
    <>
      <ScreenHeader code={isVendor ? "FBL1N" : "FBL5N"} title={isVendor ? "Vendor line items" : "Customer line items"}>
        {isVendor
          ? "Every vendor invoice and whether it is still unpaid. Post a payment to clear an open item."
          : "Every customer invoice and whether it is still unpaid. Post a receipt to clear an open item."}
      </ScreenHeader>

      {posted && <PostedBanner doc={posted} onDismiss={() => setPosted(null)} />}
      <ErrorList errors={errors} />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-lg">
          {isVendor ? "You owe" : "You are owed"}{" "}
          <strong className="font-mono tnum text-navy">₹{fmt(openTotal)}</strong>
        </p>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" className="size-4 accent-navy" checked={showCleared} onChange={(e) => setShowCleared(e.target.checked)} />
          Include cleared items
        </label>
      </div>

      {items.length === 0 ? (
        <p className="panel mt-4 p-6 text-mute">
          Nothing is open. Post a {isVendor ? "vendor" : "customer"} invoice in {isVendor ? "FB60" : "FB70"} and it will appear here.
        </p>
      ) : (
        <div className="panel mt-4 overflow-x-auto">
          <table className="data-table min-w-[40rem]">
            <thead>
              <tr>
                <th>{isVendor ? "Vendor" : "Customer"}</th>
                <th>Document</th>
                <th>Date</th>
                <th>Reference</th>
                <th className="text-right">Amount (₹)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={`${i.doc.no}-${i.lineIndex}`}>
                  <td className="font-semibold">{i.partner.name}</td>
                  <td className="font-mono text-[0.8125rem] tnum">{i.doc.no}</td>
                  <td className="whitespace-nowrap tnum">{fmtDate(i.doc.date)}</td>
                  <td>{i.doc.ref}</td>
                  <td className="num font-mono">{fmt(i.paise)}</td>
                  <td>
                    {i.open ? (
                      <button type="button" className="btn btn-sm btn-quiet" onClick={() => settle(i.doc.no, i.lineIndex)}>
                        Settle
                      </button>
                    ) : (
                      <span className="chip chip-good">Cleared</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConceptNote>
        <p>Open items are sub-ledger entries that have not yet been matched to a payment or receipt. Settling an item posts a clearing document (KZ for vendors, DZ for customers) and marks the original line as cleared.</p>
      </ConceptNote>
    </>
  );
}
