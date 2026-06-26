"use client";

import { create } from "zustand";

interface CommandPaletteUiState {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
}

/**
 * Tiny UI store so the navbar trigger button and any other surface can
 * imperatively open the global Command Palette. Mirrors the pattern used by
 * `useCallBack` in `lib/callback-store.ts`.
 */
export const useCommandPalette = create<CommandPaletteUiState>((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
  toggle: () => set((s) => ({ open: !s.open })),
}));
