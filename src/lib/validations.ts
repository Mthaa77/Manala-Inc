import { z } from "zod";

/**
 * Contact form schema — shared between the client component and the API route
 * so validation rules stay in sync. The honeypot field `company_website` is
 * intentionally NOT in this schema as a "required-empty" assertion; the API
 * route inspects it directly. Including it in the parsed schema lets Zod
 * strip/accept it without surfacing errors to genuine users.
 */
export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  organisation: z
    .string()
    .max(160, "Organisation name is too long.")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .min(6, "Please enter a contact number.")
    .max(40, "Phone number is too long.")
    .regex(
      /^[0-9+()\-\s]+$/,
      "Please enter a valid phone number (digits, spaces, +, -, brackets only)."
    ),
  practiceArea: z
    .string()
    .min(1, "Please select a practice area."),
  preferredContactMethod: z.enum(["Email", "Phone"], {
    message: "Please choose a preferred contact method.",
  }),
  summary: z
    .string()
    .min(20, "Please provide a brief summary (at least 20 characters).")
    .max(1000, "Please limit your summary to 1000 characters."),
  consent: z
    .boolean()
    .refine((v) => v === true, "Please acknowledge the privacy notice to continue."),
  // Honeypot — must remain empty. Validated server-side.
  company_website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/**
 * Sanitise a string for safe logging — collapses whitespace and limits length.
 */
export function sanitiseForLog(value: string | undefined, max = 200): string {
  if (!value) return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}
