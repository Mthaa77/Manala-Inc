"use client";

import { create } from "zustand";

/**
 * Global UI state for the Cookie Policy detail modal.
 *
 * The modal can be opened from:
 *   - the footer "Cookie Policy" link,
 *   - the cookie-consent banner's "Manage" preferences panel,
 *   - any other surface that wants to surface detailed cookie info.
 *
 * Mirrors the existing `callback-store` / `command-palette-store`
 * pattern: a single `open` boolean with `setOpen` and `toggle` setters.
 */
interface CookiePolicyState {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
}

export const useCookiePolicy = create<CookiePolicyState>((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
  toggle: () => set((s) => ({ open: !s.open })),
}));
