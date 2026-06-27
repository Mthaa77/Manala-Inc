"use client";

import { Printer } from "lucide-react";

export function PrintButton({ className }: { className?: string }) {
  return (
    <button
      onClick={() => window.print()}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-border bg-card text-sm font-medium text-charcoal hover:border-forest/30 hover:text-forest transition-colors ${className || ""}`}
    >
      <Printer className="h-4 w-4" />
      Print this page
    </button>
  );
}
