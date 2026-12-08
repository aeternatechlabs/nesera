"use client";

import { useId, useState } from "react";
import {
  AP_ACCOUNT, AR_ACCOUNT, GST_INPUT, GST_OUTPUT, PARTNERS,
  accountLabel, fmt, isoToday, parseAmount, toPaise,
  type Doc, type Line,
} from "@/lib/fico/engine";
import { postDocument } from "@/lib/fico/store";
import { AccountOptions, ConceptNote, CostCenterOptions, ErrorList, PostedBanner, ScreenHeader } from "./shared";

const RATES = [0, 5, 12, 18];

export function InvoiceForm({ kind }: { kind: "vendor" | "customer" }) {
  const uid = useId();
  const isVendor = kind === "vendor";
  const partners = PARTNERS.filter((p) => p.kind === kind);

  const [partner, setPartner] = useState(partners[0].id);
  const [date, setDate] = useState(isoToday());
  const [ref, setRef] = useState("");
  const [text, setText] = useState("");
  const [net, setNet] = useState("");
  const [rate, setRate] = useState(18);
  const [account, setAccount] = useState(isVendor ? "430000" : "800000");
  const [cc, setCc] = useState(isVendor ? "1000" : "");
  const [errors, setErrors] = useState<string[]>([]);
  const [posted, setPosted] = useState<Doc | null>(null);

  const netValue = parseAmount(net);
  const netPaise = Number.isFinite(netValue) && netValue > 0 ? toPaise(netValue) : 0;
  const gstPaise = Math.round((netPaise * rate) / 100);
  const grossPaise = netPaise + gstPaise;

  const preview: (Line & { label: string })[] = isVendor
    ? [
        { account, dc: "D", paise: netPaise, costCenter: cc || undefined, label: accountLabel(account) },
        ...(gstPaise ? [{ account: GST_INPUT, dc: "D" as const, paise: gstPaise, label: accountLabel(GST_INPUT) }] : []),
        { account: AP_ACCOUNT, dc: "C", paise: grossPaise, partner, label: `${accountLabel(AP_ACCOUNT)} (${partners.find((p) => p.id === partner)?.name})` },
      ]
    : [
        { account: AR_ACCOUNT, dc: "D", paise: grossPaise, partner, label: `${accountLabel(AR_ACCOUNT)} (${partners.find((p) => p.id === partner)?.name})` },
        { account, dc: "C", paise: netPaise, label: accountLabel(account) },
        ...(gstPaise ? [{ account: GST_OUTPUT, dc: "C" as const, paise: gstPaise, label: accountLabel(GST_OUTPUT) }] : []),
      ];

  function example() {
    if (isVendor) {
      setPartner("V1003"); setRef("MB-8841"); setText("Internet for December");
      setNet("2000"); setRate(18); setAccount("430000"); setCc("1000");
    } else {
      setPartner("C2002"); setRef("INV-0092"); setText("Spoken English batch fees");
      setNet("15000"); setRate(18); setAccount("800000");
    }
    setErrors([]); setPosted(null);
  }

  function post() {
    const errs: string[] = [];
    if (!(netPaise > 0)) errs.push("Enter an invoice amount greater than zero.");
    if (!account) errs.push(isVendor ? "Choose the expense account." : "Choose the revenue account.");
    if (errs.length) { setErrors(errs); setPosted(null); return; }
    const result = postDocument({
      type: isVendor ? "KR" : "DR",
      date,
      ref: ref.trim() || "—",
      text: text.trim() || (isVendor ? "Vendor invoice" : "Customer invoice"),
      lines: preview.map(({ label: _l, ...l }) => l),
    });
    if (!result.ok) { setErrors(result.errors); setPosted(null); return; }
    setErrors([]); setPosted(result.doc);
    setRef(""); setText(""); setNet("");
  }

  return (
    <>
      <ScreenHeader code={isVendor ? "FB60" : "FB70"} title={isVendor ? "Post vendor invoice" : "Post customer invoice"}>
        {isVendor
          ? "Record a purchase invoice. SAP credits the vendor (AP) and debits the expense and GST accounts."
          : "Record a sales invoice. SAP debits the customer (AR) and credits the revenue and GST accounts."}
      </ScreenHeader>

      {posted && <PostedBanner doc={posted} onDismiss={() => setPosted(null)} />}
      <ErrorList errors={errors} />

      <div className="panel p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor={`${uid}-partner`}>{isVendor ? "Vendor" : "Customer"}</label>
            <select id={`${uid}-partner`} className="field" value={partner} onChange={(e) => setPartner(e.target.value)}>
              {partners.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor={`${uid}-date`}>Invoice date</label>
            <input id={`${uid}-date`} type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor={`${uid}-ref`}>Reference</label>
            <input id={`${uid}-ref`} className="field" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="Invoice number" />
          </div>
          <div>
            <label className="label" htmlFor={`${uid}-text`}>Description</label>
            <input id={`${uid}-text`} className="field" value={text} onChange={(e) => setText(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor={`${uid}-net`}>Net amount (₹)</label>
            <input id={`${uid}-net`} className="field font-mono" value={net} onChange={(e) => setNet(e.target.value)} placeholder="0.00" />
          </div>
          <div>
            <label className="label" htmlFor={`${uid}-rate`}>GST rate</label>
            <select id={`${uid}-rate`} className="field" value={rate} onChange={(e) => setRate(Number(e.target.value))}>
              {RATES.map((r) => <option key={r} value={r}>{r}%</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor={`${uid}-acct`}>{isVendor ? "Expense account" : "Revenue account"}</label>
            <select id={`${uid}-acct`} className="field" value={account} onChange={(e) => setAccount(e.target.value)}>
              <AccountOptions types={isVendor ? ["expense"] : ["revenue"]} />
            </select>
          </div>
          {isVendor && (
            <div>
              <label className="label" htmlFor={`${uid}-cc`}>Cost centre</label>
              <select id={`${uid}-cc`} className="field" value={cc} onChange={(e) => setCc(e.target.value)}>
                <option value="">None</option>
                <CostCenterOptions />
              </select>
            </div>
          )}
        </div>

        {netPaise > 0 && (
          <div className="mt-6 overflow-x-auto rounded-lg border border-line">
            <table className="data-table min-w-[28rem]">
              <thead><tr><th>Account</th><th>D/C</th><th className="text-right">Amount (₹)</th></tr></thead>
              <tbody>
                {preview.map((l, i) => (
                  <tr key={i}>
                    <td className="text-sm">{l.label}</td>
                    <td className={l.dc === "D" ? "text-blue font-semibold" : "text-sun-deep font-semibold"}>{l.dc === "D" ? "Debit" : "Credit"}</td>
                    <td className="num font-mono">{fmt(l.paise)}</td>
                  </tr>
                ))}
                <tr className="font-semibold">
                  <td colSpan={2}>Gross total</td>
                  <td className="num font-mono">₹{fmt(grossPaise)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={post}>Post document</button>
          <button type="button" className="btn btn-quiet" onClick={example}>Load example</button>
        </div>
      </div>

      <ConceptNote>
        <p>{isVendor ? "FB60 posts a vendor invoice (document type KR). The AP reconciliation account is updated automatically — you cannot post to it directly." : "FB70 posts a customer invoice (document type DR). The AR reconciliation account is updated automatically."}</p>
      </ConceptNote>
    </>
  );
}
