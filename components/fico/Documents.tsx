"use client";

import { useState } from "react";
import { DOC_TYPE_LABEL, accountByNo, costCenterById, fmt, fmtDate, partnerById, type DocType } from "@/lib/fico/engine";
import { useLedger } from "@/lib/fico/store";
import { ConceptNote, ScreenHeader } from "./shared";

export function Documents() {
  const { docs } = useLedger();
  const [type, setType] = useState<DocType | "all">("all");
  const [q, setQ] = useState("");
  const [selectedNo, setSelectedNo] = useState<string | null>(null);

  const rows = [...docs]
    .reverse()
    .filter((d) => type === "all" || d.type === type)
    .filter((d) => {
      const s = q.trim().toLowerCase();
      return !s || d.no.includes(s) || d.text.toLowerCase().includes(s) || d.ref.toLowerCase().includes(s);
    });
  const selected = docs.find((d) => d.no === selectedNo) ?? rows[0];

  return (
    <>
      <ScreenHeader code="FB03" title="Display document">
        Browse every posted document. Select one to see its line items.
      </ScreenHeader>

      <div className="flex flex-wrap gap-3">
        <div>
          <label htmlFor="doc-q" className="sr-only">Search documents</label>
          <input id="doc-q" className="field !w-64" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search number, text or reference" />
        </div>
        <div>
          <label htmlFor="doc-type" className="sr-only">Document type</label>
          <select id="doc-type" className="field !w-auto" value={type} onChange={(e) => setType(e.target.value as DocType | "all")}>
            <option value="all">All document types</option>
            {(Object.keys(DOC_TYPE_LABEL) as DocType[]).map((t) => (
              <option key={t} value={t}>{t} · {DOC_TYPE_LABEL[t]}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 grid gap-6 xl:grid-cols-[1fr_1.1fr]">
        <div className="panel max-h-[32rem] overflow-auto">
          {rows.length === 0 ? (
            <p className="p-6 text-mute">No documents match. Clear the search or choose another type.</p>
          ) : (
            <table className="data-table">
              <thead className="sticky top-0 bg-white">
                <tr><th>Document</th><th>Type</th><th>Date</th><th>Text</th></tr>
              </thead>
              <tbody>
                {rows.map((d) => {
                  const active = selected?.no === d.no;
                  return (
                    <tr key={d.no} className={active ? "!bg-sky-soft" : ""}>
                      <td>
                        <button type="button" onClick={() => setSelectedNo(d.no)} aria-pressed={active} className="font-mono text-[0.8125rem] font-medium text-blue underline underline-offset-2 tnum">
                          {d.no}
                        </button>
                        {!d.seed && <span className="chip chip-sun ml-2">Yours</span>}
                      </td>
                      <td>{d.type}</td>
                      <td className="whitespace-nowrap tnum">{fmtDate(d.date)}</td>
                      <td>{d.text}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {selected && (
          <div className="panel p-5">
            <p className="font-mono text-sm font-semibold tnum">{selected.no}</p>
            <p className="mt-1 text-mute">{fmtDate(selected.date)} · {DOC_TYPE_LABEL[selected.type]} · {selected.text}</p>
            <table className="data-table mt-4">
              <thead><tr><th>Account</th><th>D/C</th><th className="text-right">Amount (₹)</th><th>Details</th></tr></thead>
              <tbody>
                {selected.lines.map((l, i) => {
                  const acct = accountByNo(l.account);
                  const partner = l.partner ? partnerById(l.partner) : undefined;
                  const cc = l.costCenter ? costCenterById(l.costCenter) : undefined;
                  return (
                    <tr key={i}>
                      <td className="text-sm"><span className="font-mono tnum">{l.account}</span> {acct?.name}</td>
                      <td className={l.dc === "D" ? "text-blue font-semibold" : "text-sun-deep font-semibold"}>{l.dc === "D" ? "Dr" : "Cr"}</td>
                      <td className="num font-mono">{fmt(l.paise)}</td>
                      <td className="text-sm text-mute">
                        {partner?.name}{cc ? ` · ${cc.name}` : ""}{l.cleared ? " · Cleared" : ""}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConceptNote>
        <p>FB03 is a display-only transaction. You can view any posted document but cannot change it. To reverse a document you would use FB08 (not in this lab).</p>
      </ConceptNote>
    </>
  );
}
