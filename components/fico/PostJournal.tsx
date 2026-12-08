"use client";

import { useId, useState } from "react";
import { accountByNo, fmt, isoToday, parseAmount, toPaise, type Doc } from "@/lib/fico/engine";
import { postDocument } from "@/lib/fico/store";
import { AccountOptions, ConceptNote, CostCenterOptions, ErrorList, PostedBanner, ScreenHeader } from "./shared";

type Row = { id: number; account: string; dc: "D" | "C"; amount: string; cc: string };

let rowId = 0;
const blank = (dc: "D" | "C"): Row => ({ id: ++rowId, account: "", dc, amount: "", cc: "" });

export function PostJournal() {
  const uid = useId();
  const [date, setDate] = useState(isoToday());
  const [ref, setRef] = useState("");
  const [text, setText] = useState("");
  const [rows, setRows] = useState<Row[]>(() => [blank("D"), blank("C")]);
  const [errors, setErrors] = useState<string[]>([]);
  const [posted, setPosted] = useState<Doc | null>(null);

  const amounts = rows.map((r) => {
    const v = parseAmount(r.amount);
    return Number.isFinite(v) && v > 0 ? toPaise(v) : 0;
  });
  const debit = rows.reduce((s, r, i) => s + (r.dc === "D" ? amounts[i] : 0), 0);
  const credit = rows.reduce((s, r, i) => s + (r.dc === "C" ? amounts[i] : 0), 0);
  const diff = debit - credit;
  const balanced = diff === 0 && debit > 0;

  function update(id: number, patch: Partial<Row>) {
    setRows((rs) =>
      rs.map((r) => {
        if (r.id !== id) return r;
        const next = { ...r, ...patch };
        if (patch.account !== undefined && accountByNo(next.account)?.type !== "expense") next.cc = "";
        return next;
      }),
    );
  }

  function example() {
    setRef("RENT-DEC"); setText("Rent for December");
    setRows([
      { id: ++rowId, account: "400000", dc: "D", amount: "35000", cc: "1000" },
      { id: ++rowId, account: "113100", dc: "C", amount: "35000", cc: "" },
    ]);
    setErrors([]); setPosted(null);
  }

  function post() {
    const result = postDocument({
      type: "SA",
      date,
      ref: ref.trim() || "—",
      text: text.trim() || "G/L journal entry",
      lines: rows.map((r, i) => ({
        account: r.account,
        dc: r.dc,
        paise: amounts[i],
        costCenter: r.cc || undefined,
      })),
    });
    if (!result.ok) { setErrors(result.errors); setPosted(null); return; }
    setErrors([]); setPosted(result.doc);
    setRef(""); setText(""); setRows([blank("D"), blank("C")]);
  }

  return (
    <>
      <ScreenHeader code="FB50" title="Post G/L journal entry">
        Debit one or more accounts and credit others. SAP will only post the document when debits equal credits.
      </ScreenHeader>

      {posted && <PostedBanner doc={posted} onDismiss={() => setPosted(null)} />}
      <ErrorList errors={errors} />

      <div className="panel p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="label" htmlFor={`${uid}-date`}>Document date</label>
            <input id={`${uid}-date`} type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor={`${uid}-ref`}>Reference</label>
            <input id={`${uid}-ref`} className="field" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="e.g. RENT-DEC" />
          </div>
          <div>
            <label className="label" htmlFor={`${uid}-text`}>Description</label>
            <input id={`${uid}-text`} className="field" value={text} onChange={(e) => setText(e.target.value)} />
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="data-table min-w-[36rem]">
            <thead>
              <tr>
                <th>Account</th>
                <th>D / C</th>
                <th>Amount (₹)</th>
                <th>Cost centre</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id}>
                  <td>
                    <select className="field !w-full" value={r.account} onChange={(e) => update(r.id, { account: e.target.value })}>
                      <AccountOptions skipRecon />
                    </select>
                  </td>
                  <td>
                    <select className="field !w-24" value={r.dc} onChange={(e) => update(r.id, { dc: e.target.value as "D" | "C" })}>
                      <option value="D">Debit</option>
                      <option value="C">Credit</option>
                    </select>
                  </td>
                  <td>
                    <input className="field font-mono !w-32" value={r.amount} onChange={(e) => update(r.id, { amount: e.target.value })} placeholder="0.00" />
                  </td>
                  <td>
                    {accountByNo(r.account)?.type === "expense" ? (
                      <select className="field !w-full" value={r.cc} onChange={(e) => update(r.id, { cc: e.target.value })}>
                        <option value="">None</option>
                        <CostCenterOptions />
                      </select>
                    ) : (
                      <span className="text-mute text-sm">—</span>
                    )}
                  </td>
                  <td>
                    {rows.length > 2 && (
                      <button type="button" className="text-bad hover:underline text-sm" onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))}>
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setRows((rs) => [...rs, blank("D")])}>+ Debit line</button>
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setRows((rs) => [...rs, blank("C")])}>+ Credit line</button>
          </div>
          <p className={`font-mono text-sm tnum ${balanced ? "text-good" : "text-bad"}`}>
            {balanced ? "Balanced ✓" : `Difference: ₹${fmt(Math.abs(diff))}`}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={post} disabled={!balanced}>Post document</button>
          <button type="button" className="btn btn-quiet" onClick={example}>Load example</button>
        </div>
      </div>

      <ConceptNote>
        <p>FB50 is used for G/L-only journal entries (document type SA). Every posting must balance: total debits must equal total credits. Reconciliation accounts (AP/AR) cannot be posted to directly — use FB60/FB70 for those.</p>
      </ConceptNote>
    </>
  );
}
