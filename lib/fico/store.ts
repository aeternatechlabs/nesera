"use client";

import { useSyncExternalStore } from "react";
import { createLocalStore } from "../local-store";
import {
  postDoc as enginePost,
  settleItem as engineSettle,
  SEED_STATE,
  type Doc,
  type LedgerState,
  type PostResult,
} from "./engine";

const store = createLocalStore<LedgerState>("nesara.fico.v1", SEED_STATE);

export function useLedger(): LedgerState {
  return useSyncExternalStore(store.subscribe, store.get, store.getServer);
}

export function postDocument(draft: Omit<Doc, "no">): PostResult {
  const result = enginePost(store.get(), draft);
  if (result.ok) store.set(result.state);
  return result;
}

export function settleOpenItem(target: { docNo: string; lineIndex: number }, date: string): PostResult {
  const result = engineSettle(store.get(), target, date);
  if (result.ok) store.set(result.state);
  return result;
}

export function resetLedger() {
  store.set(SEED_STATE);
}
