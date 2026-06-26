"use client";

import { useEffect } from "react";
import { create } from "zustand";

/**
 * Reading list / bookmark store.
 *
 * Persists the user's saved article slugs to `localStorage` (key:
 * `manala-reading-list`) so the reading list survives page reloads and
 * navigation across the site.
 *
 * SSR safety:
 *  - The initial state is always `{ savedSlugs: [], hasHydrated: false }`.
 *  - `hydrate()` is a no-op on the server and is safe to call inside a
 *    `useEffect` on the client.
 *  - Components should gate any saved-state-dependent UI on `hasHydrated`
 *    (or use the `useMounted()` hook below) to avoid hydration mismatches:
 *    the server-rendered HTML always reflects "not saved", and the client
 *    only reflects the persisted state after `hydrate()` runs.
 */

const STORAGE_KEY = "manala-reading-list";

function readFromStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((s): s is string => typeof s === "string");
  } catch {
    return [];
  }
}

function writeToStorage(slugs: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
  } catch {
    // Quota exceeded, private mode, or storage disabled — silently ignore.
    // The in-memory state still updates for the current session.
  }
}

export interface ReadingListState {
  /** Slugs of articles the user has bookmarked. */
  savedSlugs: string[];
  /** True once `hydrate()` has run on the client. Server + first client
   *  render always see `false` to prevent hydration mismatches. */
  hasHydrated: boolean;
  /** Load persisted slugs from localStorage. Idempotent — safe to call
   *  multiple times; only the first call after mount has any effect. */
  hydrate: () => void;
  /** Toggle a slug in/out of the saved list. */
  toggle: (slug: string) => void;
  /** Add a slug (no-op if already saved). */
  add: (slug: string) => void;
  /** Remove a slug (no-op if not saved). */
  remove: (slug: string) => void;
  /** Clear all saved slugs. */
  clear: () => void;
  /** Returns a snapshot array of all saved slugs (useful for undo flows). */
  snapshot: () => string[];
  /** Whether the given slug is currently saved. Returns `false` until
   *  the store has hydrated on the client. */
  has: (slug: string) => boolean;
}

export const useReadingList = create<ReadingListState>((set, get) => ({
  savedSlugs: [],
  hasHydrated: false,

  hydrate: () => {
    if (get().hasHydrated) return;
    set({ savedSlugs: readFromStorage(), hasHydrated: true });
  },

  toggle: (slug) => {
    const current = get().savedSlugs;
    const next = current.includes(slug)
      ? current.filter((s) => s !== slug)
      : [...current, slug];
    writeToStorage(next);
    set({ savedSlugs: next, hasHydrated: true });
  },

  add: (slug) => {
    const current = get().savedSlugs;
    if (current.includes(slug)) return;
    const next = [...current, slug];
    writeToStorage(next);
    set({ savedSlugs: next, hasHydrated: true });
  },

  remove: (slug) => {
    const current = get().savedSlugs;
    if (!current.includes(slug)) return;
    const next = current.filter((s) => s !== slug);
    writeToStorage(next);
    set({ savedSlugs: next, hasHydrated: true });
  },

  clear: () => {
    writeToStorage([]);
    set({ savedSlugs: [], hasHydrated: true });
  },

  snapshot: () => [...get().savedSlugs],

  has: (slug) => get().hasHydrated && get().savedSlugs.includes(slug),
}));

/**
 * Convenience hook: returns `false` during SSR and on the first client
 * render, then `true` after mount — at which point the store has also
 * been hydrated from `localStorage`.
 *
 * Use this to gate any UI that depends on persisted saved state so the
 * server-rendered HTML matches the first client render.
 */
export function useReadingListMounted(): boolean {
  const hasHydrated = useReadingList((s) => s.hasHydrated);
  useEffect(() => {
    // Trigger hydration on first client mount. Idempotent — subsequent
    // calls (e.g. when multiple components use this hook) are no-ops.
    useReadingList.getState().hydrate();
  }, []);
  return hasHydrated;
}
