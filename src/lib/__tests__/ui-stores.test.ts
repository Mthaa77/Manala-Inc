import { describe, it, expect, beforeEach } from "vitest";
import { useCallBack } from "@/lib/callback-store";
import { useCommandPalette } from "@/lib/command-palette-store";
import { useCookiePolicy } from "@/lib/cookie-policy-store";

const stores = [
  { name: "useCallBack", store: useCallBack },
  { name: "useCommandPalette", store: useCommandPalette },
  { name: "useCookiePolicy", store: useCookiePolicy },
];

describe.each(stores)("$name open/close UI store", ({ store }) => {
  beforeEach(() => store.setState({ open: false }));

  it("defaults to closed", () => {
    expect(store.getState().open).toBe(false);
  });

  it("setOpen updates the flag", () => {
    store.getState().setOpen(true);
    expect(store.getState().open).toBe(true);
    store.getState().setOpen(false);
    expect(store.getState().open).toBe(false);
  });

  it("toggle flips the flag", () => {
    store.getState().toggle();
    expect(store.getState().open).toBe(true);
    store.getState().toggle();
    expect(store.getState().open).toBe(false);
  });
});
