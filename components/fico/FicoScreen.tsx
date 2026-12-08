"use client";

import { PostJournal } from "./PostJournal";
import { InvoiceForm } from "./InvoiceForm";
import { OpenItems } from "./OpenItems";
import { Documents } from "./Documents";
import { ChartOfAccounts, CostCenters, Statements, TrialBalance } from "./Reports";

export function FicoScreen({ slug }: { slug: string }) {
  switch (slug) {
    case "fb50":
      return <PostJournal />;
    case "fb60":
      return <InvoiceForm kind="vendor" />;
    case "fb70":
      return <InvoiceForm kind="customer" />;
    case "fbl1n":
      return <OpenItems kind="vendor" />;
    case "fbl5n":
      return <OpenItems kind="customer" />;
    case "fb03":
      return <Documents />;
    case "fs00":
      return <ChartOfAccounts />;
    case "fs10n":
      return <TrialBalance />;
    case "f01":
      return <Statements />;
    case "ksb1":
      return <CostCenters />;
    default:
      return null;
  }
}