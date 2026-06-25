"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Users, X } from "lucide-react";
import { TeamCard } from "@/components/site/team-card";
import { practiceAreas } from "@/data/practiceAreas";
import type { PracticeAreaSlug } from "@/data/practiceAreas";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

interface TeamExplorerProps {
  members: TeamMember[];
}

const ALL = "all";

export function TeamExplorer({ members }: TeamExplorerProps) {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<string>(ALL);

  // Only show chips for practice areas that at least one member is linked to.
  const availablePracticeAreas = useMemo(() => {
    const usedSlugs = new Set<string>();
    for (const member of members) {
      for (const slug of member.practiceAreas) {
        usedSlugs.add(slug);
      }
    }
    return practiceAreas.filter((p) => usedSlugs.has(p.slug));
  }, [members]);

  const filtered = useMemo(() => {
    if (selected === ALL) return members;
    const slug = selected as PracticeAreaSlug;
    return members.filter((m) => m.practiceAreas.includes(slug));
  }, [members, selected]);

  const hasActiveFilter = selected !== ALL;

  const handleClear = () => setSelected(ALL);

  return (
    <div>
      {/* Practice area filter chips — only rendered when at least one
          member is linked to a practice area. */}
      {availablePracticeAreas.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs uppercase tracking-[0.16em] text-stone/80 font-medium mr-1">
            Practice area
          </span>
          <motion.button
            type="button"
            layout={reduce ? false : true}
            onClick={() => setSelected(ALL)}
            aria-pressed={selected === ALL}
            className={cn(
              "inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300",
              selected === ALL
                ? "bg-forest text-ivory border-forest"
                : "bg-card border-border text-charcoal hover:border-forest/40"
            )}
          >
            All
          </motion.button>
          {availablePracticeAreas.map((area) => {
            const isActive = selected === area.slug;
            return (
              <motion.button
                key={area.slug}
                type="button"
                layout={reduce ? false : true}
                onClick={() => setSelected(area.slug)}
                aria-pressed={isActive}
                className={cn(
                  "inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300",
                  isActive
                    ? "bg-forest text-ivory border-forest"
                    : "bg-card border-border text-charcoal hover:border-forest/40"
                )}
              >
                {area.shortTitle}
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Result count + clear */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <p className="text-sm text-stone">
          Showing{" "}
          <span className="font-medium text-charcoal">{filtered.length}</span>{" "}
          of{" "}
          <span className="font-medium text-charcoal">{members.length}</span>{" "}
          team members
        </p>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 text-sm text-stone hover:text-forest transition-colors"
          >
            <X className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* Results grid */}
      {filtered.length > 0 ? (
        <motion.div
          layout={reduce ? false : true}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((member, i) => (
              <motion.div
                key={member.slug}
                layout={reduce ? false : true}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <TeamCard member={member} index={Math.min(i, 4)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <AnimatePresence>
          <motion.div
            key="empty"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center justify-center text-center py-16 md:py-20 px-6 rounded-2xl border border-dashed border-border bg-ivory-warm/40"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory border border-border text-stone mb-5">
              <Users className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-2">
              No team members in this practice area.
            </h3>
            <p className="text-sm md:text-base text-stone leading-relaxed max-w-md mb-6">
              Try selecting a different practice area, or view all members of
              the team.
            </p>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 rounded-full bg-forest text-ivory px-5 py-2.5 text-sm font-medium hover:bg-forest-light transition-colors"
            >
              <X className="h-4 w-4" />
              Clear filter
            </button>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
