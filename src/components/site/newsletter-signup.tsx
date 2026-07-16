"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Check, Loader2, ArrowRight } from "lucide-react";
import { newsletterSchema, type NewsletterValues } from "@/lib/validations";
import { cn } from "@/lib/utils";

interface NewsletterSignupProps {
  variant?: "default" | "compact";
  className?: string;
}

export function NewsletterSignup({ variant = "default", className }: NewsletterSignupProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "", consent: false, company_website: "" },
  });

  const onSubmit = async (values: NewsletterValues) => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/newsletter", {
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
        reset();
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("[newsletter-signup] Failed to submit subscription:", err);
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          "flex items-center gap-3 p-5 rounded-xl bg-forest/8 border border-forest/20",
          className
        )}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory flex-shrink-0">
          <Check className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-medium text-charcoal">Subscription confirmed.</p>
          <p className="text-xs text-stone mt-0.5">
            Check your inbox to confirm. You can unsubscribe at any time.
          </p>
        </div>
      </motion.div>
    );
  }

  if (variant === "compact") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className={cn("space-y-3", className)}>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone" />
            <input
              {...register("email")}
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              className="w-full h-11 pl-10 pr-4 rounded-full bg-ivory/50 border border-border text-sm text-charcoal placeholder:text-stone/60 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-light transition-colors disabled:opacity-60 flex-shrink-0"
          >
            {status === "loading" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                Subscribe
                <ArrowRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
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
        <label className="flex items-start gap-2 text-xs text-stone leading-relaxed">
          <input
            type="checkbox"
            {...register("consent")}
            className="mt-0.5 h-3.5 w-3.5 rounded border-border text-forest focus:ring-forest/20"
          />
          <span>
            I consent to receive occasional legal insights from Manala & Co
            Incorporated. I understand I can unsubscribe at any time and that my
            information is processed per the{" "}
            <a href="/privacy-notice" className="text-forest underline hover:text-forest-light">
              Privacy Notice
            </a>
            .
          </span>
        </label>
        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        {errors.consent && <p className="text-xs text-destructive">{errors.consent.message}</p>}
        {errorMessage && <p className="text-xs text-destructive">{errorMessage}</p>}
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn(
        "relative p-6 md:p-8 rounded-2xl border border-border bg-card overflow-hidden",
        className
      )}
    >
      <div className="absolute top-0 left-0 right-0 h-px brass-line opacity-50" />
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest/8 text-forest">
          <Mail className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-serif text-lg font-semibold text-charcoal">Legal Insights</h3>
          <p className="text-xs text-stone">Occasional updates. No spam. Unsubscribe anytime.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone" />
          <input
            {...register("email")}
            type="email"
            placeholder="Your email address"
            aria-label="Email address"
            className="w-full h-12 pl-10 pr-4 rounded-full bg-ivory/50 border border-border text-sm text-charcoal placeholder:text-stone/60 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-1.5 h-12 px-6 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-light transition-colors disabled:opacity-60 flex-shrink-0"
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Subscribe
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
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
          I consent to receive occasional legal insights and firm updates from
          Manala & Co Incorporated. I understand I can unsubscribe at any time
          and that my information is processed in accordance with the{" "}
          <a href="/privacy-notice" className="text-forest underline hover:text-forest-light">
            Privacy Notice
          </a>
          .
        </span>
      </label>

      <AnimatePresence>
        {errors.email && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-destructive mt-3"
          >
            {errors.email.message}
          </motion.p>
        )}
        {errors.consent && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-destructive mt-3"
          >
            {errors.consent.message}
          </motion.p>
        )}
        {errorMessage && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-destructive mt-3"
          >
            {errorMessage}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
