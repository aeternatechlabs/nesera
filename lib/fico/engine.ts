/**
 * FICO practice lab engine — a small double-entry ledger.
 * Amounts are stored as integer paise so totals never drift.
 * This is a training simulator that follows SAP FI/CO concepts and transaction codes.
 * It is not SAP software and does not connect to SAP.
 */

export type AccountType = "asset" | "liability" | "equity" | "revenue" | "expense";
export type Recon = "AP" | "AR";

export type Account = {
  no: string;
  name: string;
  type: AccountType;
  recon?: Recon;
};

export const AP_ACCOUNT = "160000";
export const AR_ACCOUNT = "140000";
export const BANK_ACCOUNT = "113100";
export const GST_INPUT = "154000";
export const GST_OUTPUT = "175000";

export const ACCOUNTS: Account[] = [
  { no: "110000", name: "Cash in hand", type: "asset" },
  { no: BANK_ACCOUNT, name: "Bank current account", type: "asset" },
  { no: AR_ACCOUNT, name: "Trade receivables (customers)", type: "asset", recon: "AR" },
  { no: GST_INPUT, name: "GST input credit", type: "asset" },
  { no: "170000", name: "Computers and lab equipment", type: "asset" },
  { no: AP_ACCOUNT, name: "Trade payables (vendors)", type: "liability", recon: "AP" },
  { no: GST_OUTPUT, name: "GST output payable", type: "liability" },
  { no: "300000", name: "Share capital", type: "equity" },
  { no: "800000", name: "Course fee income", type: "revenue" },
  { no: "801000", name: "Xerox, print and lamination income", type: "revenue" },
  { no: "400000", name: "Rent", type: "expense" },
  { no: "410000", name: "Staff salaries", type: "expense" },
  { no: "420000", name: "Electricity", type: "expense" },
  { no: "430000", name: "Internet and telephone", type: "expense" },
  { no: "440000", name: "Stationery and consumables", type: "expense" },
  { no: "450000", name: "Marketing and advertising", type: "expense" },
  { no: "460000", name: "Repairs and maintenance", type: "expense" },
];

export const accountByNo = (no: string) => ACCOUNTS.find((a) => a.no === no);
export const accountLabel = (no: string) => {
  const a = accountByNo(no);
  return a ? `${a.no} · ${a.name}` : no;
};

export type CostCenter = { id: string; name: string; owner: string; planPaise: number };

export const COST_CENTERS: CostCenter[] = [
  { id: "1000", name: "Administration", owner: "Office manager", planPaise: 90_000_00 },
  { id: "2000", name: "Training lab", owner: "Head trainer", planPaise: 110_000_00 },
  { id: "3000", name: "Marketing and admissions", owner: "Admissions lead", planPaise: 15_000_00 },
];

export const costCenterById = (id?: string) => COST_CENTERS.find((c) => c.id === id);

export type Partner = { id: string; name: string; kind: "vendor" | "customer" };

export const PARTNERS: Partner[] = [
  { id: "V1001", name: "Sri Venkateshwara Computers", kind: "vendor" },
  { id: "V1002", name: "Bengaluru Paper and Stationers", kind: "vendor" },
  { id: "V1003", name: "Metro Broadband", kind: "vendor" },
  { id: "C2001", name: "Greenleaf Traders", kind: "customer" },
  { id: "C2002", name: "Lakeview Medicals", kind: "customer" },
  { id: "C2003", name: "Walk-in print customers", kind: "customer" },
];

export const partnerById = (id?: string) => PARTNERS.find((p) => p.id === id);

export type DocType = "SA" | "KR" | "DR" | "KZ" | "DZ";

export const DOC_TYPE_LABEL: Record<DocType, string> = {
  SA: "G/L journal",
  KR: "Vendor invoice",
  DR: "Customer invoice",
  KZ: "Vendor payment",
  DZ: "Customer receipt",
};

export type Line = {
  account: string;
  dc: "D" | "C";
  paise: number;
  costCenter?: string;
  partner?: string;
  cleared?: boolean;
};

export type Doc = {
  no: string;
  type: DocType;
  date: string;
  ref: string;
  text: string;
  lines: Line[];
  seed?: boolean;
};

export type LedgerState = { docs: Doc[]; nextNo: number };

export type PostResult =
  | { ok: true; doc: Doc; state: LedgerState }
  | { ok: false; errors: string[] };

export const COMPANY = {
  code: "NCE1",
  name: "Nesara Computer Education",
  fiscalYear: "2025–26",
  currency: "INR",
};

/** Format paise as rupees with commas, no symbol. */
export function fmt(paise: number): string {
  return (paise / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export function isoToday(): string {
  return new Date().toISOString().slice(0, 10);
}

export function parseAmount(s: string): number {
  return parseFloat(s.replace(/,/g, ""));
}

export function toPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

function validate(draft: Omit<Doc, "no">): string[] {
  const errs: string[] = [];
  if (!draft.date) errs.push("Document date is required.");
  if (!draft.lines.length) errs.push("At least one line item is required.");
  const debit = draft.lines.filter((l) => l.dc === "D").reduce((s, l) => s + l.paise, 0);
  const credit = draft.lines.filter((l) => l.dc === "C").reduce((s, l) => s + l.paise, 0);
  if (debit !== credit) errs.push(`Document is not balanced. Debit ₹${fmt(debit)}, Credit ₹${fmt(credit)}.`);
  if (debit === 0) errs.push("Amount must be greater than zero.");
  for (const l of draft.lines) {
    if (!accountByNo(l.account)) errs.push(`Account ${l.account} does not exist.`);
    if (l.paise <= 0) errs.push("All line amounts must be greater than zero.");
  }
  return errs;
}

export function postDoc(state: LedgerState, draft: Omit<Doc, "no">): PostResult {
  const errors = validate(draft);
  if (errors.length) return { ok: false, errors };
  const no = `${draft.type}${String(state.nextNo).padStart(10, "0")}`;
  const doc: Doc = { ...draft, no };
  return { ok: true, doc, state: { docs: [...state.docs, doc], nextNo: state.nextNo + 1 } };
}

export function settleItem(
  state: LedgerState,
  target: { docNo: string; lineIndex: number },
  date: string,
): PostResult {
  const doc = state.docs.find((d) => d.no === target.docNo);
  if (!doc) return { ok: false, errors: ["Document not found."] };
  const line = doc.lines[target.lineIndex];
  if (!line) return { ok: false, errors: ["Line not found."] };
  if (line.cleared) return { ok: false, errors: ["Item is already cleared."] };

  const isAP = ACCOUNTS.find((a) => a.no === line.account)?.recon === "AP";
  const clearType: DocType = isAP ? "KZ" : "DZ";
  const clearDc: "D" | "C" = line.dc === "C" ? "D" : "C";

  const draft: Omit<Doc, "no"> = {
    type: clearType,
    date,
    ref: `CLR-${doc.no}`,
    text: `Clear ${doc.no} line ${target.lineIndex + 1}`,
    lines: [
      { account: line.account, dc: clearDc, paise: line.paise, partner: line.partner },
      { account: BANK_ACCOUNT, dc: line.dc, paise: line.paise },
    ],
  };

  const result = postDoc(state, draft);
  if (!result.ok) return result;

  // Mark original line as cleared
  const updatedDocs = result.state.docs.map((d) => {
    if (d.no !== target.docNo) return d;
    return {
      ...d,
      lines: d.lines.map((l, i) => (i === target.lineIndex ? { ...l, cleared: true } : l)),
    };
  });

  return { ok: true, doc: result.doc, state: { ...result.state, docs: updatedDocs } };
}

export type OpenItem = {
  doc: Doc;
  lineIndex: number;
  partner: Partner;
  paise: number;
  open: boolean;
};

export function openItems(docs: Doc[], recon: Recon, includeCleared = false): OpenItem[] {
  const out: OpenItem[] = [];
  for (const doc of docs) {
    doc.lines.forEach((line, lineIndex) => {
      const acct = accountByNo(line.account);
      if (acct?.recon !== recon) return;
      if (!line.partner) return;
      const partner = partnerById(line.partner);
      if (!partner) return;
      const open = !line.cleared;
      if (!includeCleared && !open) return;
      out.push({ doc, lineIndex, partner, paise: line.paise, open });
    });
  }
  return out;
}

export type BalanceRow = { account: Account; debit: number; credit: number; balance: number };

export function trialBalance(docs: Doc[]): BalanceRow[] {
  const map = new Map<string, { debit: number; credit: number }>();
  for (const doc of docs) {
    for (const line of doc.lines) {
      const cur = map.get(line.account) ?? { debit: 0, credit: 0 };
      if (line.dc === "D") cur.debit += line.paise;
      else cur.credit += line.paise;
      map.set(line.account, cur);
    }
  }
  return ACCOUNTS.map((account) => {
    const { debit, credit } = map.get(account.no) ?? { debit: 0, credit: 0 };
    const balance =
      account.type === "asset" || account.type === "expense" ? debit - credit : credit - debit;
    return { account, debit, credit, balance };
  });
}

export type Statements = { revenue: number; expenses: number; profit: number; assets: number; liabilities: number; equity: number };

export function statements(docs: Doc[]): Statements {
  const tb = trialBalance(docs);
  const sum = (type: AccountType) => tb.filter((r) => r.account.type === type).reduce((s, r) => s + r.balance, 0);
  const revenue = sum("revenue");
  const expenses = sum("expense");
  const profit = revenue - expenses;
  const assets = sum("asset");
  const liabilities = sum("liability");
  const equity = sum("equity");
  return { revenue, expenses, profit, assets, liabilities, equity };
}

export type CostCenterRow = { cc: CostCenter; actual: number; plan: number; variance: number };

export function costCenterReport(docs: Doc[]): CostCenterRow[] {
  const map = new Map<string, number>();
  for (const doc of docs) {
    for (const line of doc.lines) {
      if (!line.costCenter) continue;
      const acct = accountByNo(line.account);
      if (acct?.type !== "expense") continue;
      const paise = line.dc === "D" ? line.paise : -line.paise;
      map.set(line.costCenter, (map.get(line.costCenter) ?? 0) + paise);
    }
  }
  return COST_CENTERS.map((cc) => {
    const actual = map.get(cc.id) ?? 0;
    return { cc, actual, plan: cc.planPaise, variance: cc.planPaise - actual };
  });
}

export type TCode = { slug: string; code: string; title: string; group: string };

export const TCODES: TCode[] = [
  { slug: "fb50", code: "FB50", title: "Post G/L journal entry", group: "Posting" },
  { slug: "fb60", code: "FB60", title: "Post vendor invoice", group: "Posting" },
  { slug: "fb70", code: "FB70", title: "Post customer invoice", group: "Posting" },
  { slug: "fbl1n", code: "FBL1N", title: "Vendor line items", group: "Open items" },
  { slug: "fbl5n", code: "FBL5N", title: "Customer line items", group: "Open items" },
  { slug: "fb03", code: "FB03", title: "Display document", group: "Documents" },
  { slug: "fs00", code: "FS00", title: "Chart of accounts", group: "Master data" },
  { slug: "fs10n", code: "FS10N", title: "G/L balances (trial balance)", group: "Reports" },
  { slug: "f01", code: "F.01", title: "Financial statements", group: "Reports" },
  { slug: "ksb1", code: "KSB1", title: "Cost centre actual line items", group: "Controlling" },
];

export const tcodeBySlug = (slug: string) => TCODES.find((t) => t.slug === slug.toLowerCase());
export const resolveTcode = (input: string) =>
  TCODES.find((t) => t.code.toLowerCase() === input.toLowerCase() || t.slug === input.toLowerCase());

export type Exercise = {
  id: string;
  title: string;
  steps: string;
  tcode: string;
  done: (docs: Doc[]) => boolean;
};

export const EXERCISES: Exercise[] = [
  {
    id: "ex1",
    title: "Post opening bank balance",
    steps: "FB50 — Debit Bank (113100), Credit Share capital (300000). Amount: ₹5,00,000.",
    tcode: "FB50",
    done: (docs) =>
      docs.some(
        (d) =>
          d.type === "SA" &&
          d.lines.some((l) => l.account === BANK_ACCOUNT && l.dc === "D" && l.paise >= 50_000_00),
      ),
  },
  {
    id: "ex2",
    title: "Post vendor invoice",
    steps: "FB60 — Vendor: Metro Broadband. Expense account: Internet (430000). Amount: ₹2,000 + 18% GST.",
    tcode: "FB60",
    done: (docs) => docs.some((d) => d.type === "KR"),
  },
  {
    id: "ex3",
    title: "Post customer invoice",
    steps: "FB70 — Revenue account: Course fee income (800000). Amount: ₹15,000 + 18% GST.",
    tcode: "FB70",
    done: (docs) => docs.some((d) => d.type === "DR"),
  },
  {
    id: "ex4",
    title: "Settle vendor open item",
    steps: "FBL1N — Select the vendor invoice and click Settle to clear the payable.",
    tcode: "FBL1N",
    done: (docs) => docs.some((d) => d.type === "KZ"),
  },
  {
    id: "ex5",
    title: "Post rent journal entry",
    steps: "FB50 — Debit Rent (400000), cost centre 1000. Credit Bank (113100). Amount: ₹35,000.",
    tcode: "FB50",
    done: (docs) =>
      docs.some(
        (d) =>
          d.type === "SA" &&
          d.lines.some((l) => l.account === "400000" && l.dc === "D" && l.costCenter === "1000"),
      ),
  },
];

const SEED_DOCS: Doc[] = [
  {
    no: "SA0000000001",
    type: "SA",
    date: "2025-04-01",
    ref: "OPEN-BAL",
    text: "Opening balances",
    seed: true,
    lines: [
      { account: BANK_ACCOUNT, dc: "D", paise: 5_00_000_00 },
      { account: "300000", dc: "C", paise: 5_00_000_00 },
    ],
  },
  {
    no: "KR0000000002",
    type: "KR",
    date: "2025-04-05",
    ref: "RENT-APR",
    text: "April rent",
    seed: true,
    lines: [
      { account: "400000", dc: "D", paise: 35_000_00, costCenter: "1000" },
      { account: AP_ACCOUNT, dc: "C", paise: 35_000_00, partner: "V1001" },
    ],
  },
];

export const SEED_STATE: LedgerState = { docs: SEED_DOCS, nextNo: 3 };
