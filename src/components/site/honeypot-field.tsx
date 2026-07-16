import type { InputHTMLAttributes } from "react";

/**
 * Hidden honeypot input shared by the public forms. Real users never see or
 * fill this field; bots that auto-fill every input trip it, and the API routes
 * silently discard those submissions. Spread a react-hook-form
 * `register("company_website")` onto it.
 */
export function HoneypotField(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="text"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute -left-[9999px] h-0 w-0 opacity-0"
      {...props}
    />
  );
}
