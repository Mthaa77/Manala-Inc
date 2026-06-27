"use client";

import dynamic from "next/dynamic";

/* ------------------------------------------------------------------ */
/* LazyOverlays — client wrapper for deferred interactive modals       */
/* ------------------------------------------------------------------ */
/* layout.tsx is a Server Component, so next/dynamic with ssr:false    */
/* must live inside a Client Component. This wrapper holds the four    */
/* heavy interactive overlays (~1,658 lines of client JS + deps).      */
/* They are never visible on first paint — each only mounts on a user  */
/* action. Deferring them chops a large chunk off the initial bundle.  */
/* ------------------------------------------------------------------ */

const CallBackModal = dynamic(
  () => import("@/components/site/callback-modal").then((m) => m.CallBackModal),
  { ssr: false }
);
const CommandPalette = dynamic(
  () => import("@/components/site/command-palette").then((m) => m.CommandPalette),
  { ssr: false }
);
const CookiePolicyModal = dynamic(
  () =>
    import("@/components/site/cookie-policy-modal").then(
      (m) => m.CookiePolicyModal
    ),
  { ssr: false }
);
const PremiumCursor = dynamic(
  () => import("@/components/site/premium-cursor").then((m) => m.PremiumCursor),
  { ssr: false }
);

export function LazyOverlays() {
  return (
    <>
      <CallBackModal />
      <CommandPalette />
      <CookiePolicyModal />
      <PremiumCursor />
    </>
  );
}
