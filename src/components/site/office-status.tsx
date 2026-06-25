"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageSquare, Clock } from "lucide-react";

import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/**
 * Office hours status widget for Manala & Co Incorporated.
 *
 * Computes the firm's current open / closed / by-appointment status based on
 * South African time (Africa/Johannesburg, UTC+2) regardless of the visitor's
 * local timezone. Includes a small set of major SA public holidays so the
 * widget correctly shows "Closed" on those days.
 *
 * Two variants:
 *  - `compact`  — small pill badge for the footer
 *  - `detailed` — full card for the contact page (live SA time + office hours table)
 *
 * To avoid SSR/client hydration mismatch, the dynamic status is only rendered
 * after the component mounts on the client. The server-rendered output shows a
 * neutral "Checking…" state.
 */

type StatusKey = "open" | "by-appointment" | "closed";

interface StatusInfo {
  key: StatusKey;
  label: string;
  /** Tailwind classes for the status dot. */
  dotClass: string;
  /** Tailwind classes for the pill border. */
  borderClass: string;
  /** Tooltip / "next change" copy. */
  nextChange: string;
  /** Holiday name if today is a public holiday, else null. */
  holidayName: string | null;
}

/**
 * South African public holidays (Africa/Johannesburg timezone).
 *
 * NOTE: This list must be reviewed and updated annually — add the next year's
 * holidays before 1 January each year. Where a public holiday falls on a
 * Sunday, the following Monday is observed as a public holiday per the SA
 * Public Holidays Act 36 of 1994 (those observed Mondays are marked).
 *
 * Source: South African Government public holiday calendar.
 */
const saPublicHolidays: Record<string, string> = {
  // --- 2024 (kept for end-of-year boundary safety) ---
  "2024-01-01": "New Year's Day",
  "2024-03-21": "Human Rights Day",
  "2024-03-29": "Good Friday",
  "2024-04-01": "Family Day",
  "2024-04-27": "Freedom Day",
  "2024-05-01": "Workers' Day",
  "2024-06-16": "Youth Day",
  "2024-08-09": "National Women's Day",
  "2024-09-24": "Heritage Day",
  "2024-12-16": "Day of Reconciliation",
  "2024-12-25": "Christmas Day",
  "2024-12-26": "Boxing Day",

  // --- 2025 ---
  "2025-01-01": "New Year's Day",
  "2025-03-21": "Human Rights Day",
  "2025-04-18": "Good Friday",
  "2025-04-21": "Family Day",
  "2025-04-28": "Freedom Day (observed)", // 27 Apr is Sunday
  "2025-05-01": "Workers' Day",
  "2025-06-16": "Youth Day",
  "2025-08-09": "National Women's Day",
  "2025-09-24": "Heritage Day",
  "2025-12-16": "Day of Reconciliation",
  "2025-12-25": "Christmas Day",
  "2025-12-26": "Boxing Day",

  // --- 2026 ---
  "2026-01-01": "New Year's Day",
  "2026-03-21": "Human Rights Day",
  "2026-04-03": "Good Friday",
  "2026-04-06": "Family Day",
  "2026-04-27": "Freedom Day",
  "2026-05-01": "Workers' Day",
  "2026-06-16": "Youth Day",
  "2026-08-10": "National Women's Day (observed)", // 9 Aug is Sunday
  "2026-09-24": "Heritage Day",
  "2026-12-16": "Day of Reconciliation",
  "2026-12-25": "Christmas Day",
  "2026-12-26": "Boxing Day",
};

interface SaNow {
  /** ISO date YYYY-MM-DD in SA time. */
  date: string;
  /** Day of week 1-7 where 1=Monday and 7=Sunday. */
  isoWeekday: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  /** Hour 0-23. */
  hour: number;
  /** Minute 0-59. */
  minute: number;
  /** Long weekday name e.g. "Monday". */
  dayName: string;
  /** Formatted time "HH:mm" (24h). */
  time: string;
  /** Formatted long date e.g. "25 June 2026". */
  longDate: string;
  /** Holiday name if today is a public holiday, else null. */
  holidayName: string | null;
}

/** Format a Date to "HH:mm" with leading zeros. */
function formatHHMM(hour: number, minute: number): string {
  const h = String(hour).padStart(2, "0");
  const m = String(minute).padStart(2, "0");
  return `${h}:${m}`;
}

/**
 * Compute the current SA-time parts using Intl.DateTimeFormat so the result
 * is correct regardless of the visitor's local timezone.
 */
function getSaNow(now: Date): SaNow {
  // Pull numeric parts out of the SA-timezone formatter.
  const numeric = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Johannesburg",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = numeric.formatToParts(now);
  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== "literal") map[p.type] = p.value;
  }

  const year = map.year;
  const month = map.month;
  const day = map.day;
  const date = `${year}-${month}-${day}`;

  // Intl may emit "24" for midnight in hour12:false mode on some engines.
  const rawHour = parseInt(map.hour, 10);
  const hour = Number.isNaN(rawHour) || rawHour === 24 ? 0 : rawHour;
  const minute = parseInt(map.minute, 10);

  // Compute weekday from the SA date directly (UTC noon to avoid DST edges).
  const saDateObj = new Date(`${date}T12:00:00Z`);
  const jsDay = saDateObj.getUTCDay(); // 0=Sun .. 6=Sat
  const isoWeekday = (jsDay === 0 ? 7 : jsDay) as SaNow["isoWeekday"];

  const dayNameFmt = new Intl.DateTimeFormat("en-ZA", {
    timeZone: "Africa/Johannesburg",
    weekday: "long",
  });
  const dayName = dayNameFmt.format(now);

  const longDateFmt = new Intl.DateTimeFormat("en-ZA", {
    timeZone: "Africa/Johannesburg",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const longDate = longDateFmt.format(now);

  return {
    date,
    isoWeekday,
    hour,
    minute,
    dayName,
    time: formatHHMM(hour, minute),
    longDate,
    holidayName: saPublicHolidays[date] ?? null,
  };
}

/** Determine the firm's current open / closed / by-appointment status. */
function computeStatus(sa: SaNow): StatusInfo {
  const { isoWeekday, hour, minute, holidayName } = sa;
  const isWeekday = isoWeekday >= 1 && isoWeekday <= 5;
  const isSaturday = isoWeekday === 6;
  const isSunday = isoWeekday === 7;

  // Public holiday — always closed.
  if (holidayName) {
    return {
      key: "closed",
      label: "Closed",
      dotClass: "bg-stone",
      borderClass: "border-stone/40",
      nextChange: "Closed for public holiday. Opens next business day at 08:00.",
      holidayName,
    };
  }

  // Mon–Fri 08:00–17:00 (inclusive of exactly 17:00).
  if (isWeekday) {
    const minutesSinceMidnight = hour * 60 + minute;
    const openAt = 8 * 60;
    const closeAt = 17 * 60;
    if (minutesSinceMidnight >= openAt && minutesSinceMidnight <= closeAt) {
      return {
        key: "open",
        label: "Open now",
        dotClass: "bg-emerald-500",
        borderClass: "border-emerald-600/40",
        nextChange: "Open until 17:00 today",
        holidayName: null,
      };
    }
    if (minutesSinceMidnight < openAt) {
      return {
        key: "closed",
        label: "Closed",
        dotClass: "bg-stone",
        borderClass: "border-stone/40",
        nextChange: "Opens today at 08:00",
        holidayName: null,
      };
    }
    // After 17:00 on a weekday.
    if (isoWeekday === 5) {
      // Friday after hours → opens Monday.
      return {
        key: "closed",
        label: "Closed",
        dotClass: "bg-stone",
        borderClass: "border-stone/40",
        nextChange: "Opens Monday at 08:00",
        holidayName: null,
      };
    }
    return {
      key: "closed",
      label: "Closed",
      dotClass: "bg-stone",
      borderClass: "border-stone/40",
      nextChange: "Opens tomorrow at 08:00",
      holidayName: null,
    };
  }

  if (isSaturday) {
    return {
      key: "by-appointment",
      label: "By appointment",
      dotClass: "bg-brass",
      borderClass: "border-brass/40",
      nextChange: "Saturday — by appointment only",
      holidayName: null,
    };
  }

  // Sunday
  return {
    key: "closed",
    label: "Closed",
    dotClass: "bg-stone",
    borderClass: "border-stone/40",
    nextChange: "Opens Monday at 08:00",
    holidayName: null,
  };
}

/** Determine which office-hours row corresponds to "today" (for highlight). */
function todayOfficeHoursRow(sa: SaNow): 0 | 1 | 2 {
  if (sa.holidayName) return 2; // Sunday & Public Holidays
  if (sa.isoWeekday >= 1 && sa.isoWeekday <= 5) return 0; // Mon–Fri
  if (sa.isoWeekday === 6) return 1; // Saturday
  return 2; // Sunday
}

interface OfficeStatusProps {
  variant: "compact" | "detailed";
  className?: string;
}

export function OfficeStatus({ variant, className }: OfficeStatusProps) {
  const [mounted, setMounted] = React.useState(false);
  const [sa, setSa] = React.useState<SaNow | null>(null);
  const reduceMotion = useReducedMotion();

  // Tick every 60 seconds once mounted.
  React.useEffect(() => {
    setMounted(true);
    const update = () => setSa(getSaNow(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (variant === "compact") {
    return (
      <CompactOfficeStatus
        mounted={mounted}
        sa={sa}
        className={className}
        reduceMotion={!!reduceMotion}
      />
    );
  }

  return (
    <DetailedOfficeStatus
      mounted={mounted}
      sa={sa}
      className={className}
      reduceMotion={!!reduceMotion}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Compact variant — footer pill                                              */
/* -------------------------------------------------------------------------- */

interface CompactProps {
  mounted: boolean;
  sa: SaNow | null;
  className?: string;
  reduceMotion: boolean;
}

function CompactOfficeStatus({ mounted, sa, className, reduceMotion }: CompactProps) {
  const status = sa ? computeStatus(sa) : null;

  const pill = (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border bg-card/80 backdrop-blur-sm",
        status ? status.borderClass : "border-stone/30",
        "text-charcoal/80",
        className
      )}
      aria-live="polite"
    >
      {mounted && status ? (
        <>
          <span className="relative flex h-2 w-2">
            {status.key === "open" && !reduceMotion && (
              <span
                className={cn(
                  "absolute inline-flex h-full w-full rounded-full opacity-75",
                  status.dotClass,
                  "animate-ping"
                )}
              />
            )}
            <span
              className={cn(
                "relative inline-flex h-2 w-2 rounded-full",
                status.dotClass
              )}
            />
          </span>
          {status.label}
        </>
      ) : (
        <>
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex h-2 w-2 rounded-full bg-stone/60" />
          </span>
          Checking…
        </>
      )}
    </span>
  );

  // Tooltip only when we have a real status.
  if (!mounted || !status) {
    return pill;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
          aria-label={`Office status: ${status.label}. ${status.nextChange}`}
        >
          {pill}
        </button>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="max-w-[220px] text-center leading-relaxed"
      >
        {status.nextChange}
        {status.holidayName && (
          <span className="block text-brass-light mt-0.5">
            {status.holidayName}
          </span>
        )}
      </TooltipContent>
    </Tooltip>
  );
}

/* -------------------------------------------------------------------------- */
/* Detailed variant — contact page card                                       */
/* -------------------------------------------------------------------------- */

interface DetailedProps {
  mounted: boolean;
  sa: SaNow | null;
  className?: string;
  reduceMotion: boolean;
}

function DetailedOfficeStatus({ mounted, sa, className, reduceMotion }: DetailedProps) {
  const status = sa ? computeStatus(sa) : null;
  const todayRow = sa ? todayOfficeHoursRow(sa) : null;

  const isOpen = status?.key === "open";

  const ctaHref = isOpen
    ? `tel:${siteConfig.phone.primary.replace(/\s+/g, "")}`
    : "/contact";
  const ctaLabel = isOpen ? "Call now" : "Leave a message";
  const CtaIcon = isOpen ? Phone : MessageSquare;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "glass-panel rounded-2xl p-6 max-w-sm forest-glow shadow-sm",
        className
      )}
      aria-label="Office hours status"
    >
      {/* Status badge */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <span
          className={cn(
            "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border",
            status ? status.borderClass : "border-stone/30",
            "bg-card/80 text-charcoal"
          )}
          aria-live="polite"
        >
          {mounted && status ? (
            <>
              <span className="relative flex h-2.5 w-2.5">
                {status.key === "open" && !reduceMotion && (
                  <span
                    className={cn(
                      "absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping",
                      status.dotClass
                    )}
                  />
                )}
                <span
                  className={cn(
                    "relative inline-flex h-2.5 w-2.5 rounded-full",
                    status.dotClass
                  )}
                />
              </span>
              {status.label}
            </>
          ) : (
            <>
              <span className="relative flex h-2.5 w-2.5">
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-stone/60" />
              </span>
              Checking…
            </>
          )}
        </span>

        {status?.holidayName && (
          <span className="text-[10px] uppercase tracking-luxury text-brass text-right leading-tight max-w-[50%]">
            {status.holidayName}
          </span>
        )}
      </div>

      {/* Live SA time + date */}
      <div className="mb-5">
        <div className="flex items-baseline gap-2 mb-1">
          <Clock className="h-4 w-4 text-brass" />
          <span className="text-[10px] uppercase tracking-luxury text-stone">
            Pretoria · SAST (UTC+2)
          </span>
        </div>
        <div className="font-serif text-4xl font-semibold text-charcoal tabular-nums leading-none">
          {mounted && sa ? sa.time : "—:—"}
        </div>
        <div className="text-sm text-stone mt-1.5">
          {mounted && sa ? `${sa.dayName}, ${sa.longDate}` : "Loading current time…"}
        </div>
        {mounted && status && (
          <p className="text-xs text-stone/80 mt-2 leading-relaxed">
            {status.nextChange}
          </p>
        )}
      </div>

      {/* Office hours table */}
      <div className="rounded-lg border border-border/60 bg-ivory/40 overflow-hidden mb-4">
        <table className="w-full text-sm">
          <tbody>
            {siteConfig.officeHours.map((row, idx) => {
              const isToday = todayRow === idx;
              return (
                <tr
                  key={row.day}
                  className={cn(
                    "border-b last:border-b-0 border-border/60 transition-colors",
                    isToday ? "bg-forest/5" : ""
                  )}
                >
                  <td
                    className={cn(
                      "py-2 px-3 text-charcoal/80",
                      isToday && "font-medium text-forest"
                    )}
                  >
                    {row.day}
                    {isToday && (
                      <span className="ml-2 inline-flex items-center gap-1 text-[10px] uppercase tracking-luxury text-brass">
                        Today
                      </span>
                    )}
                  </td>
                  <td
                    className={cn(
                      "py-2 px-3 text-stone text-right tabular-nums",
                      isToday && "font-medium text-charcoal"
                    )}
                  >
                    {row.hours}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Public holiday note */}
      <p className="text-xs text-stone/80 leading-relaxed mb-5">
        Closed on South African public holidays.
      </p>

      {/* CTA */}
      {isOpen ? (
        <a
          href={ctaHref}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest text-ivory hover:bg-forest-light px-5 py-2.5 text-sm font-medium tracking-wide transition-all shadow-sm hover:shadow-md"
        >
          <CtaIcon className="h-4 w-4" />
          {ctaLabel}
        </a>
      ) : (
        <Link
          href={ctaHref}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest text-ivory hover:bg-forest-light px-5 py-2.5 text-sm font-medium tracking-wide transition-all shadow-sm hover:shadow-md"
        >
          <CtaIcon className="h-4 w-4" />
          {ctaLabel}
        </Link>
      )}
    </motion.div>
  );
}
