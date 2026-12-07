"use client";

import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { parseProgress, serialiseProgress } from "@/platform/forms/progress";

// Save progress on this device (W-06 / W-21). Answers are autosaved to
// localStorage (debounced) and restored on load. Excluded keys (consents) are
// never saved or restored, and file inputs are never passed in. Every storage
// call is wrapped: private windows and blocked storage turn the feature off.

const DEBOUNCE_MS = 500;

// What was stored when the form mounted, read once per key so the snapshot
// stays stable for useSyncExternalStore.
const loaded = new Map<string, string | null>();

function readStored(key: string): string | null {
  if (!loaded.has(key)) {
    let raw: string | null = null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      raw = null;
    }
    loaded.set(key, raw);
  }
  return loaded.get(key) ?? null;
}

let storageOk: boolean | undefined;
function storageAvailable(): boolean {
  if (storageOk === undefined) {
    try {
      const probe = "nayokan:probe";
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
      storageOk = true;
    } catch {
      storageOk = false;
    }
  }
  return storageOk;
}

const noopSubscribe = () => () => {};

/**
 * `saved`: answers stored on this device (empty on the server and during
 * hydration, so markup matches). `enabled`: whether saving works here.
 * `save(values)`: call with the full current answers after each change
 * (debounced). `clear()`: call on a successful submit. `exclude` must be a
 * stable (module-level) array.
 */
export function useSavedProgress(key: string, exclude: readonly string[]) {
  const raw = useSyncExternalStore(noopSubscribe, () => readStored(key), () => null);
  const enabled = useSyncExternalStore(noopSubscribe, storageAvailable, () => false);
  const timer = useRef<number | undefined>(undefined);
  const pending = useRef<Record<string, string> | null>(null);
  const done = useRef(false);

  const flush = useCallback(() => {
    window.clearTimeout(timer.current);
    const values = pending.current;
    pending.current = null;
    if (!values || done.current) return;
    try {
      const json = serialiseProgress(values, exclude);
      if (json) window.localStorage.setItem(key, json);
      else window.localStorage.removeItem(key);
    } catch {
      // Quota or blocked storage: saving is best-effort.
    }
  }, [key, exclude]);

  // Write any pending answers when the page is hidden or the form unmounts,
  // and forget the cached read so a later mount (client-side navigation)
  // restores the latest answers.
  useEffect(() => {
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
      loaded.delete(key);
    };
  }, [key, flush]);

  const save = useCallback(
    (values: Record<string, string>) => {
      if (done.current) return;
      pending.current = values;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, DEBOUNCE_MS);
    },
    [flush],
  );

  const clear = useCallback(() => {
    done.current = true;
    pending.current = null;
    window.clearTimeout(timer.current);
    loaded.set(key, null);
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Nothing to clear.
    }
  }, [key]);

  const saved = useMemo(() => parseProgress(raw, exclude), [raw, exclude]);
  return { saved, enabled, save, clear };
}
