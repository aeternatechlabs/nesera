"use client";

/**
 * Tiny localStorage-backed store for the demo.
 * Works with React's useSyncExternalStore, so there are no hydration
 * mismatches and no setState-in-effect patterns.
 */
export type LocalStore<T> = {
  subscribe: (listener: () => void) => () => void;
  get: () => T;
  getServer: () => T;
  set: (next: T) => void;
  update: (fn: (current: T) => T) => void;
};

export function createLocalStore<T>(key: string, seed: T): LocalStore<T> {
  const listeners = new Set<() => void>();
  let cachedRaw: string | null | undefined;
  let cachedValue: T = seed;

  function read(): T {
    if (typeof window === "undefined") return seed;
    let raw: string | null = null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      return cachedValue;
    }
    if (raw === cachedRaw) return cachedValue;
    cachedRaw = raw;
    if (raw === null) {
      cachedValue = seed;
    } else {
      try {
        cachedValue = JSON.parse(raw) as T;
      } catch {
        cachedValue = seed;
      }
    }
    return cachedValue;
  }

  function emit() {
    listeners.forEach((l) => l());
  }

  function onStorage(e: StorageEvent) {
    if (e.key === key) emit();
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      if (listeners.size === 1 && typeof window !== "undefined") {
        window.addEventListener("storage", onStorage);
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0 && typeof window !== "undefined") {
          window.removeEventListener("storage", onStorage);
        }
      };
    },
    get: read,
    getServer: () => seed,
    set(next) {
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Storage can be blocked (private mode). Keep the value in memory.
        cachedRaw = undefined;
        cachedValue = next;
      }
      emit();
    },
    update(fn) {
      this.set(fn(read()));
    },
  };
}