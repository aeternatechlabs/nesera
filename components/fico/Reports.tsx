"use client";

import { useState } from "react";
import {
  ACCOUNTS, COMPANY, costCenterReport, fmt, fmtDate, statements, trialBalance, type AccountType,
} from "@/lib/fico/engine";
import { useLedger } from "@/lib/fico/store";
import { ConceptNote, ScreenHeader } from "./shared";

const TYPE_LABEL: Record<AccountType, string> = {
  asset: "Assets", liability: "Liabilities", equity: "Equity", revenue: "Revenue", expense: "Expenses",
};

export function ChartOfAccounts() {
  return (
    <>
      <ScreenHeader code="FS00" title="Chart of accounts">
        All G/L accounts for company code {COMPANY.code}. Pick from this list when you post.
      </ScreenHeader>
      <div className="panel overflow-x-auto">
        <table className="data-table min-w-[32rem]">
          <thead>
            <tr><th>Account</th><th>Name</th><th>Type</th><th>Reconciliation</th></tr>
          </thead>
          <tbody>
            {ACCOUNTS.map((a) => (
              <tr key={a.no}>
                <td className="font-mono tnum">{a.no}</td>
                <td className="font-semibold">{a.name}</td>
                <td>{TYPE_LABEL[a.type]}</td>
                <td>
                  {a.recon
                    ? <span className="chip chip-sun">{a.recon === "AP" ? "Vendors (AP)" : "Customers (AR)"}</span>
                    : <span className="text-mute">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ConceptNote>
        <p>The chart of accounts is the master list every posting refers to. Reconciliation accounts are controlled by sub-ledgers: you never post to them directly, only through vendor and customer documents.</p>
      </ConceptNote>
    </>
  );
}

export function TrialBalance() {
  const { docs } = useLedger();
  const [hideZero, setHideZero] = useState(false);
  const tb = trialBalance(docs).filter((b) => !hideZero || b.debit || b.credit);
  const totalD = tb.reduce((s, b) => s + b.debit, 0);
  const totalC = tb.reduce((s, b) => s + b.credit, 0);

  return (
    <>
      <ScreenHeader code="FS10N" title="G/L balances (trial balance)">
        Debits, credits and the balance of every account for fiscal year {COMPANY.fiscalYear}.
      </ScreenHeader>
      <label className="mb-4 flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" className="size-4 accent-navy" checked={hideZero} onChange={(e) => setHideZero(e.target.checked)} />
        Hide accounts with no postings
      </label>
      <div className="panel overflow-x-auto">
        <table className="data-table min-w-[36rem]">
          <thead>
            <tr>
              <th>Account</th>
              <th className="text-right">Debit (₹)</th>
              <th className="text-right">Credit (₹)</th>
              <th className="text-right">Balance (₹)</th>
            </tr>
          </thead>
          <tbody>
            {tb.map((b) => (
              <tr key={b.account.no}>
                <td><span className="font-mono tnum">{b.account.no}</span> {b.account.name}</td>
                <td className="num font-mono">{b.debit ? fmt(b.debit) : "—"}</td>
                <td className="num font-mono">{b.credit ? fmt(b.credit) : "—"}</td>
                <td className="num font-mono font-semibold">{b.balance ? fmt(b.balance) : "—"}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="font-semibold">
              <td>Total</td>
              <td className="num font-mono">₹{fmt(totalD)}</td>
              <td className="num font-mono">₹{fmt(totalC)}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
      <ConceptNote>
        <p>The trial balance lists every account with its total debits, total credits and net balance. If total debits do not equal total credits, there is a posting error — but in a double-entry system this should never happen.</p>
      </ConceptNote>
    </>
  );
}

export function Statements() {
  const { docs } = useLedger();
  const s = statements(docs);

  return (
    <>
      <ScreenHeader code="F.01" title="Financial statements">
        Profit and loss account and balance sheet for {COMPANY.name}.
      </ScreenHeader>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel p-5">
          <h3 className="font-display text-lg font-bold">Profit and loss</h3>
          <table className="data-table mt-3">
            <tbody>
              <tr><td>Revenue</td><td className="num font-mono">₹{fmt(s.revenue)}</td></tr>
              <tr><td>Expenses</td><td className="num font-mono">₹{fmt(s.expenses)}</td></tr>
              <tr className="font-semibold border-t border-line">
                <td>{s.profit >= 0 ? "Net profit" : "Net loss"}</td>
                <td className={`num font-mono ${s.profit >= 0 ? "text-good" : "text-bad"}`}>₹{fmt(Math.abs(s.profit))}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="panel p-5">
          <h3 className="font-display text-lg font-bold">Balance sheet</h3>
          <table className="data-table mt-3">
            <tbody>
              <tr><td>Assets</td><td className="num font-mono">₹{fmt(s.assets)}</td></tr>
              <tr><td>Liabilities</td><td className="num font-mono">₹{fmt(s.liabilities)}</td></tr>
              <tr><td>Equity</td><td className="num font-mono">₹{fmt(s.equity)}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <ConceptNote>
        <p>F.01 generates the statutory financial statements. The balance sheet must balance: Assets = Liabilities + Equity. Retained profit flows from the P&L into equity.</p>
      </ConceptNote>
    </>
  );
}

export function CostCenters() {
  const { docs } = useLedger();
  const rows = costCenterReport(docs);

  return (
    <>
      <ScreenHeader code="KSB1" title="Cost centre actual line items">
        Actual spend vs plan for each cost centre in {COMPANY.fiscalYear}.
      </ScreenHeader>
      <div className="panel overflow-x-auto">
        <table className="data-table min-w-[32rem]">
          <thead>
            <tr>
              <th>Cost centre</th>
              <th className="text-right">Actual (₹)</th>
              <th className="text-right">Plan (₹)</th>
              <th className="text-right">Variance (₹)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.cc.id}>
                <td><span className="font-mono tnum">{r.cc.id}</span> {r.cc.name}</td>
                <td className="num font-mono">{fmt(r.actual)}</td>
                <td className="num font-mono">{fmt(r.plan)}</td>
                <td className={`num font-mono font-semibold ${r.variance >= 0 ? "text-good" : "text-bad"}`}>
                  {r.variance >= 0 ? "+" : ""}{fmt(r.variance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ConceptNote>
        <p>Cost centres collect expenses by department or function. Assign a cost centre when posting expense accounts in FB50 or FB60. A positive variance means you are under budget.</p>
      </ConceptNote>
    </>
  );
}
