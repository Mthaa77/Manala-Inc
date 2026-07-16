"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send, ShieldCheck, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { SubtleReveal } from "@/components/site/reveal";
import { practiceAreas } from "@/data/practiceAreas";
import { cn } from "@/lib/utils";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";

interface ContactFormProps {
  /** Optional pre-filled note (e.g. "Enquiring about Thato Manala"). */
  attorneyNote?: string;
  className?: string;
}

const CONFIDENTIALITY_WARNING =
  "Please do not send confidential documents, privileged material, detailed personal information, or sensitive case facts through this form. A conflict check and formal mandate must be completed before legal representation is confirmed.";

const PRIVACY_STATEMENT =
  "By submitting this form, you acknowledge that Manala & Co may process your information for the purpose of responding to your enquiry in accordance with its Privacy Notice.";

export function ContactForm({ attorneyNote, className }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      organisation: "",
      email: "",
      phone: "",
      practiceArea: "",
      preferredContactMethod: undefined,
      summary: attorneyNote ? `Enquiring about ${attorneyNote}. ` : "",
      consent: false,
      company_website: "",
    },
  });

  const summaryValue = watch("summary") ?? "";
  const summaryCount = summaryValue.length;

  const onSubmit = async (values: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      let data: { success?: boolean; message?: string; errors?: Record<string, string> } = {};
      try {
        data = await res.json();
      } catch {
        // ignore JSON parse errors; treat as generic failure
      }

      if (!res.ok || !data.success) {
        if (data.errors) {
          // Surface the first field error to the user
          const firstKey = Object.keys(data.errors)[0];
          toast.error(data.errors[firstKey] ?? "Please check the form and try again.");
        } else {
          toast.error(
            data.message ??
              "Something went wrong while submitting your enquiry. Please try again or email us directly."
          );
        }
        return;
      }

      toast.success(
        data.message ?? "Thank you for your enquiry. We will be in touch shortly."
      );
      reset({
        fullName: "",
        organisation: "",
        email: "",
        phone: "",
        practiceArea: "",
        preferredContactMethod: undefined,
        summary: "",
        consent: false,
        company_website: "",
      });
    } catch (err) {
      console.error("[contact-form] Failed to submit enquiry:", err);
      toast.error(
        "We could not submit your enquiry. Please email us directly at info@manala-inc.co.za."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={cn("glass-panel rounded-2xl p-6 md:p-8 shadow-sm", className)}>
      {/* Confidentiality warning */}
      <div className="mb-6 rounded-lg border border-brass/30 bg-brass/5 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-brass mt-0.5 flex-shrink-0" />
          <p className="text-sm leading-relaxed text-charcoal/80">
            {CONFIDENTIALITY_WARNING}
          </p>
        </div>
      </div>

      {attorneyNote && (
        <div className="mb-6 rounded-lg border border-forest/20 bg-forest/5 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-forest mt-0.5 flex-shrink-0" />
            <p className="text-sm leading-relaxed text-charcoal/80">
              Enquiring about <span className="font-medium text-forest">{attorneyNote}</span>.
              Your summary has been pre-filled — feel free to add detail.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Honeypot field — hidden from humans, visible to bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="company_website" className="sr-only">
            Company website (leave blank)
          </label>
          <Input
            id="company_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("company_website")}
          />
        </div>

        {/* Full name + organisation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm font-medium text-charcoal">
              Full Name <span className="text-brass">*</span>
            </Label>
            <Input
              id="fullName"
              placeholder="Jane Mokoena"
              autoComplete="name"
              className="bg-ivory/50 border-border focus:border-forest h-11"
              aria-invalid={!!errors.fullName}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="text-xs text-destructive">{errors.fullName.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="organisation" className="text-sm font-medium text-charcoal">
              Organisation <span className="text-stone/60 font-normal">(optional)</span>
            </Label>
            <Input
              id="organisation"
              placeholder="Company / trust / individual"
              autoComplete="organization"
              className="bg-ivory/50 border-border focus:border-forest h-11"
              aria-invalid={!!errors.organisation}
              {...register("organisation")}
            />
            {errors.organisation && (
              <p className="text-xs text-destructive">{errors.organisation.message}</p>
            )}
          </div>
        </div>

        {/* Email + phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-charcoal">
              Email Address <span className="text-brass">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="jane@example.com"
              autoComplete="email"
              className="bg-ivory/50 border-border focus:border-forest h-11"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium text-charcoal">
              Phone Number <span className="text-brass">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+27 82 000 0000"
              autoComplete="tel"
              className="bg-ivory/50 border-border focus:border-forest h-11"
              aria-invalid={!!errors.phone}
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-xs text-destructive">{errors.phone.message}</p>
            )}
          </div>
        </div>

        {/* Practice area */}
        <div className="space-y-2">
          <Label htmlFor="practiceArea" className="text-sm font-medium text-charcoal">
            Practice Area <span className="text-brass">*</span>
          </Label>
          <Select
            onValueChange={(v) => setValue("practiceArea", v, { shouldValidate: true })}
            value={watch("practiceArea")}
          >
            <SelectTrigger
              id="practiceArea"
              className="bg-ivory/50 border-border focus:border-forest h-11 w-full"
              aria-invalid={!!errors.practiceArea}
            >
              <SelectValue placeholder="Select a practice area" />
            </SelectTrigger>
            <SelectContent>
              {practiceAreas.map((area) => (
                <SelectItem key={area.slug} value={area.slug}>
                  {area.title}
                </SelectItem>
              ))}
              <SelectItem value="other">Other / not sure yet</SelectItem>
            </SelectContent>
          </Select>
          {errors.practiceArea && (
            <p className="text-xs text-destructive">{errors.practiceArea.message}</p>
          )}
        </div>

        {/* Preferred contact method */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-charcoal">
            Preferred Contact Method <span className="text-brass">*</span>
          </Label>
          <RadioGroup
            className="flex flex-row gap-6 pt-1"
            value={watch("preferredContactMethod")}
            onValueChange={(v) =>
              setValue("preferredContactMethod", v as "Email" | "Phone", {
                shouldValidate: true,
              })
            }
          >
            <div className="flex items-center gap-2">
              <RadioGroupItem value="Email" id="contact-email" />
              <Label htmlFor="contact-email" className="text-sm font-normal text-charcoal cursor-pointer">
                Email
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="Phone" id="contact-phone" />
              <Label htmlFor="contact-phone" className="text-sm font-normal text-charcoal cursor-pointer">
                Phone
              </Label>
            </div>
          </RadioGroup>
          {errors.preferredContactMethod && (
            <p className="text-xs text-destructive">
              {errors.preferredContactMethod.message as string}
            </p>
          )}
        </div>

        {/* Summary */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <Label htmlFor="summary" className="text-sm font-medium text-charcoal">
              Brief Non-Confidential Summary <span className="text-brass">*</span>
            </Label>
            <span
              className={cn(
                "text-xs tabular-nums",
                summaryCount > 1000 ? "text-destructive" : "text-stone/70"
              )}
            >
              {summaryCount}/1000
            </span>
          </div>
          <Textarea
            id="summary"
            placeholder="A brief, non-confidential description of your enquiry. Please do not include privileged or sensitive information."
            className="bg-ivory/50 border-border focus:border-forest min-h-[140px] resize-y"
            aria-invalid={!!errors.summary}
            maxLength={1000}
            {...register("summary")}
          />
          {errors.summary && (
            <p className="text-xs text-destructive">{errors.summary.message}</p>
          )}
        </div>

        {/* Consent */}
        <div className="space-y-2">
          <div className="flex items-start gap-3 rounded-lg border border-border bg-ivory/30 p-4">
            <Checkbox
              id="consent"
              checked={watch("consent")}
              onCheckedChange={(v) => setValue("consent", v === true, { shouldValidate: true })}
              className="mt-0.5"
              aria-invalid={!!errors.consent}
            />
            <Label
              htmlFor="consent"
              className="text-xs leading-relaxed text-charcoal/80 font-normal cursor-pointer"
            >
              I acknowledge that Manala &amp; Co may process my information for the purpose of
              responding to my enquiry in accordance with its Privacy Notice. I understand I should
              not submit confidential or privileged information through this form.
            </Label>
          </div>
          {errors.consent && (
            <p className="text-xs text-destructive">{errors.consent.message as string}</p>
          )}
        </div>

        {/* Privacy statement */}
        <p className="text-xs leading-relaxed text-stone">{PRIVACY_STATEMENT}</p>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-12 bg-forest text-ivory hover:bg-forest-light rounded-full text-sm font-medium tracking-wide transition-all disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Enquiry
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
