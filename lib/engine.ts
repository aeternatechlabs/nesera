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
