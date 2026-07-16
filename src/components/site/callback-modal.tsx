"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, Phone, Clock, Check, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { callBackSchema, type CallBackValues } from "@/lib/validations";
import { useCallBack } from "@/lib/callback-store";
import { siteConfig } from "@/data/siteConfig";

export function CallBackModal() {
  const { open, setOpen } = useCallBack();
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CallBackValues>({
    resolver: zodResolver(callBackSchema),
    defaultValues: { name: "", phone: "", preferredTime: "Anytime", topic: "", consent: false, company_website: "" },
  });

  useEffect(() => {
    if (!open) {
      // Reset after close animation
      const t = setTimeout(() => {
        setStatus("idle");
        setErrorMessage("");
        reset();
      }, 300);
      return () => clearTimeout(t);
    }
  }, [open, reset]);

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const onSubmit = async (values: CallBackValues) => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      let data: { success?: boolean; message?: string } = {};
      try {
        data = await res.json();
      } catch {
        // Non-JSON response (e.g. an unexpected server error page).
      }
      if (res.ok && data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Something went wrong.");
      }
    } catch (err) {
      console.error("[callback-modal] Failed to submit call-back request:", err);
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className="max-w-md p-0 overflow-hidden border-border bg-card gap-0"
      >
        <DialogTitle className="sr-only">Request a Call Back</DialogTitle>
        <DialogDescription className="sr-only">
          Provide your name and phone number and we will call you back during the next business day.
        </DialogDescription>

        {/* Header */}
        <div className="relative p-6 pb-4 bg-forest text-ivory">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-ivory/70 hover:bg-ivory/10 hover:text-ivory transition-colors"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <Phone className="h-4 w-4 text-brass" />
            <span className="text-[10px] uppercase tracking-luxury text-brass font-medium">
              Request a Call Back
            </span>
          </div>
          <h2 className="font-serif text-2xl font-semibold leading-tight">
            We&apos;ll call you back.
          </h2>
          <p className="text-sm text-ivory/70 mt-2">
            During the next business day, within your preferred time window.
          </p>
        </div>

        <div className="p-6 pt-5">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-ivory mb-4">
                  <Check className="h-7 w-7" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                  Request received.
                </h3>
                <p className="text-sm text-stone leading-relaxed mb-6">
                  Thank you. We will call you back during the next business day
                  within your preferred time window.
                </p>
                <button
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-light transition-colors"
                >
                  Close
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <div>
                  <Label htmlFor="cb-name" className="text-sm font-medium text-charcoal mb-1.5 block">
                    Full Name <span className="text-brass">*</span>
                  </Label>
                  <Input
                    id="cb-name"
                    {...register("name")}
                    placeholder="Your name"
                    className="bg-ivory/50 border-border h-11 focus:border-forest"
                  />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <Label htmlFor="cb-phone" className="text-sm font-medium text-charcoal mb-1.5 block">
                    Phone Number <span className="text-brass">*</span>
                  </Label>
                  <Input
                    id="cb-phone"
                    type="tel"
                    {...register("phone")}
                    placeholder="082 000 0000"
                    className="bg-ivory/50 border-border h-11 focus:border-forest"
                  />
                  {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
                </div>

                <div>
                  <Label className="text-sm font-medium text-charcoal mb-2 block">
                    Preferred Time <span className="text-brass">*</span>
                  </Label>
                  <RadioGroup defaultValue="Anytime" className="grid grid-cols-3 gap-2">
                    {(["Morning", "Afternoon", "Anytime"] as const).map((time) => (
                      <div key={time} className="relative">
                        <RadioGroupItem
                          id={`cb-time-${time}`}
                          value={time}
                          {...register("preferredTime")}
                          className="peer sr-only"
                        />
                        <label
                          htmlFor={`cb-time-${time}`}
                          className="flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg border border-border bg-ivory/50 text-xs font-medium text-stone cursor-pointer transition-all peer-data-[state=checked]:border-forest peer-data-[state=checked]:bg-forest/8 peer-data-[state=checked]:text-forest hover:border-forest/30"
                        >
                          <Clock className="h-3 w-3" />
                          {time}
                        </label>
                      </div>
                    ))}
                  </RadioGroup>
                  {errors.preferredTime && <p className="text-xs text-destructive mt-1">{errors.preferredTime.message}</p>}
                </div>

                <div>
                  <Label htmlFor="cb-topic" className="text-sm font-medium text-charcoal mb-1.5 block">
                    Topic <span className="text-stone text-xs font-normal">(optional)</span>
                  </Label>
                  <Input
                    id="cb-topic"
                    {...register("topic")}
                    placeholder="Brief topic (non-confidential)"
                    className="bg-ivory/50 border-border h-11 focus:border-forest"
                  />
                </div>

                {/* Honeypot */}
                <input
                  type="text"
                  {...register("company_website")}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                <label className="flex items-start gap-2 text-xs text-stone leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("consent")}
                    className="mt-0.5 h-4 w-4 rounded border-border text-forest focus:ring-forest/20 cursor-pointer"
                  />
                  <span>
                    I consent to being contacted by phone by Manala & Co
                    Incorporated in relation to this request, in accordance with
                    the{" "}
                    <a href="/privacy-notice" className="text-forest underline hover:text-forest-light">
                      Privacy Notice
                    </a>
                    .
                  </span>
                </label>
                {errors.consent && <p className="text-xs text-destructive">{errors.consent.message}</p>}

                {errorMessage && (
                  <p className="text-xs text-destructive">{errorMessage}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-light transition-colors disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Phone className="h-4 w-4" />
                      Request Call Back
                    </>
                  )}
                </button>

                <p className="text-[11px] text-stone/70 text-center leading-relaxed">
                  Or call us directly:{" "}
                  <a href={`tel:${siteConfig.phone.primary}`} className="text-forest font-medium hover:text-forest-light">
                    {siteConfig.phone.primaryDisplay}
                  </a>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
