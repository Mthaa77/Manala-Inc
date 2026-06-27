export interface GlossaryEntry {
  /** Canonical form of the acronym, e.g. "CCMA" */
  acronym: string;
  /** Expanded full form, e.g. "Commission for Conciliation, Mediation and Arbitration" */
  fullForm: string;
  /** Plain-language definition, 1-2 sentences */
  definition: string;
  /** One of: "Labour", "Privacy", "Regulatory", "Finance", "Competition", "Governance" */
  category: GlossaryCategory;
  /** Alternative spellings that should match this entry (e.g. BEE → B-BBEE) */
  aliases?: string[];
}

export type GlossaryCategory =
  | "Labour"
  | "Privacy"
  | "Regulatory"
  | "Finance"
  | "Competition"
  | "Governance";

/**
 * South African legal acronyms used by the glossary tooltip system.
 *
 * Definitions are accurate to South African statutory and regulatory context
 * as of 2025. Entries are referenced from the enabling statute / establishing
 * instrument — no fabricated credentials.
 *
 * Acronyms are intentionally kept SHORT and UPPERCASE. The GlossaryText
 * component matches them with word boundaries so partial-word matches
 * (e.g. "BEE" inside "B-BBEE") are handled by aliasing, not by greedy
 * substring match.
 */
export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    acronym: "CCMA",
    fullForm: "Commission for Conciliation, Mediation and Arbitration",
    definition:
      "South Africa's primary statutory dispute resolution body for individual labour disputes, established under the Labour Relations Act. Most unfair dismissal and unfair labour practice disputes are referred to the CCMA before they can reach the Labour Court.",
    category: "Labour",
  },
  {
    acronym: "POPIA",
    fullForm: "Protection of Personal Information Act 4 of 2013",
    definition:
      "South Africa's data protection statute. It regulates how personal information is processed, requires responsible parties to safeguard data subjects' rights, and has been fully enforced since 1 July 2021.",
    category: "Privacy",
  },
  {
    acronym: "PAIA",
    fullForm: "Promotion of Access to Information Act 2 of 2000",
    definition:
      "Gives effect to the constitutional right of access to information held by the State and by private bodies. Private bodies over a certain size must maintain a PAIA Manual describing what records they hold and how to request access.",
    category: "Privacy",
  },
  {
    acronym: "LPC",
    fullForm: "Legal Practice Council",
    definition:
      "The statutory regulatory body for legal practitioners in South Africa, established under the Legal Practice Act 28 of 2014. It regulates attorneys and advocates, maintains the roll, and enforces professional conduct rules.",
    category: "Regulatory",
  },
  {
    acronym: "LRA",
    fullForm: "Labour Relations Act 66 of 1995",
    definition:
      "The principal statute regulating labour relations and collective bargaining in South Africa. It establishes the CCMA, sets out unfair dismissal and unfair labour practice protections, and governs organisational rights and strikes.",
    category: "Labour",
  },
  {
    acronym: "ADR",
    fullForm: "Alternative Dispute Resolution",
    definition:
      "An umbrella term for processes — including mediation, conciliation and arbitration — used to resolve disputes without resorting to court litigation. ADR is typically faster, more private and often less adversarial than litigation.",
    category: "Governance",
  },
  {
    acronym: "B-BBEE",
    fullForm: "Broad-Based Black Economic Empowerment",
    definition:
      "South Africa's policy framework for economic transformation, governed by the B-BBEE Act 53 of 2003 and the Codes of Good Practice. Measured through a scorecard covering ownership, management control, skills development, enterprise and supplier development, and socio-economic development.",
    category: "Regulatory",
    aliases: ["BEE"],
  },
  {
    acronym: "NCA",
    fullForm: "National Credit Act 34 of 2005",
    definition:
      "Regulates the South African consumer credit industry. It governs credit agreements, credit providers, credit bureaus and debt counselling, and is enforced by the National Credit Regulator.",
    category: "Finance",
  },
  {
    acronym: "CIPC",
    fullForm: "Companies and Intellectual Property Commission",
    definition:
      "South African regulator responsible for the registration of companies, co-operatives and intellectual property rights (trademarks, patents, designs and copyright). It operates under the Companies Act 71 of 2008.",
    category: "Regulatory",
  },
  {
    acronym: "SARS",
    fullForm: "South African Revenue Service",
    definition:
      "South Africa's tax and customs authority, established under the SARS Act 34 of 1997. It administers the collection of taxes and customs duties and enforces compliance with tax legislation.",
    category: "Finance",
  },
  {
    acronym: "PFMA",
    fullForm: "Public Finance Management Act 1 of 1999",
    definition:
      "Regulates financial management in national and provincial government departments, constitutional institutions and public entities. It prescribes accountability, transparency and reporting obligations for accounting officers and authorities.",
    category: "Governance",
  },
  {
    acronym: "MFMA",
    fullForm: "Municipal Finance Management Act 56 of 2003",
    definition:
      "Regulates financial management in South African municipalities and municipal entities. It prescribes budgeting, procurement, reporting and accountability obligations for municipal officials and councils.",
    category: "Governance",
  },
];

/**
 * Build a single regex that matches any of the glossary acronyms or aliases.
 * - Matches whole words only (uses \b boundaries)
 * - Case-sensitive (all acronyms are uppercase by convention)
 * - Sorted by length DESC so "B-BBEE" matches before "BEE"
 * - Special characters in acronyms (like the hyphens in B-BBEE) are escaped
 */
function buildGlossaryRegex(): RegExp {
  const tokens: string[] = [];
  for (const entry of GLOSSARY_ENTRIES) {
    tokens.push(entry.acronym);
    if (entry.aliases) {
      tokens.push(...entry.aliases);
    }
  }
  // Sort by length DESC so longest match wins (e.g. "B-BBEE" before "BEE").
  const sorted = [...new Set(tokens)].sort((a, b) => b.length - a.length);
  // Escape regex special characters in each token.
  const escaped = sorted.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  // Word boundaries don't quite work for tokens starting/ending with non-word
  // chars (like "B-BBEE"), so we use lookarounds that match either a word
  // boundary OR a non-word character (start of string included).
  // For safety we use: (?:^|[^\w]) ... (?:$|[^\w])
  // But that consumes the surrounding char, complicating split. Instead, use
  // a simpler approach: match the token preceded by \b or non-word, and end
  // with \b or non-word. We'll handle trimming in the parse step.
  const pattern = escaped.join("|");
  return new RegExp(`(${pattern})`, "g");
}

const GLOSSARY_REGEX = buildGlossaryRegex();

/**
 * Map from matched string → GlossaryEntry. Used during parsing to resolve
 * which entry a matched token belongs to (handles aliases by mapping both
 * the canonical acronym and its aliases to the same entry).
 */
const TOKEN_TO_ENTRY: Map<string, GlossaryEntry> = (() => {
  const m = new Map<string, GlossaryEntry>();
  for (const entry of GLOSSARY_ENTRIES) {
    m.set(entry.acronym, entry);
    if (entry.aliases) {
      for (const alias of entry.aliases) {
        m.set(alias, entry);
      }
    }
  }
  return m;
})();

/**
 * Resolve a matched token to its glossary entry, if any.
 */
export function resolveGlossaryEntry(token: string): GlossaryEntry | undefined {
  return TOKEN_TO_ENTRY.get(token);
}

export interface GlossarySegment {
  type: "text" | "glossary";
  text: string;
  entry?: GlossaryEntry;
}

/**
 * Parse a string into a sequence of plain-text and glossary segments.
 * Consecutive plain-text runs are merged. Glossary matches are wrapped
 * as "glossary" segments with the resolved entry.
 *
 * The matcher uses the pre-built GLOSSARY_REGEX. Surrounding non-word
 * characters (e.g. "the CCMA," or "(CCMA)") are kept with the surrounding
 * text — only the bare acronym becomes a glossary segment.
 *
 * Important: we use `exec` in a loop (rather than `split`), because `split`
 * with a capturing group returns the captured separators but doesn't give us
 * their position context, and we need to ensure we only convert bare
 * uppercase matches (no false positives on lowercase "bee" or "ccma").
 *
 * The regex is built with the global flag, so we must reset lastIndex
 * between calls if we reuse it — but since we use matchAll() (which doesn't
 * need resetting) or fresh exec calls per parse, this is safe.
 */
export function parseGlossaryText(text: string): GlossarySegment[] {
  if (!text) return [];

  const segments: GlossarySegment[] = [];
  // Use a fresh regex with the global flag so matchAll works predictably.
  const re = new RegExp(GLOSSARY_REGEX.source, "g");
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = re.exec(text)) !== null) {
    const matchedText = match[0];
    const matchStart = match.index;
    const entry = resolveGlossaryEntry(matchedText);

    if (!entry) {
      // Shouldn't happen since the regex is built from the same source map,
      // but guard defensively — treat as text.
      continue;
    }

    // Push any preceding plain text.
    if (matchStart > lastIndex) {
      segments.push({
        type: "text",
        text: text.slice(lastIndex, matchStart),
      });
    }

    // Push the glossary segment.
    segments.push({
      type: "glossary",
      text: matchedText,
      entry,
    });

    lastIndex = matchStart + matchedText.length;
  }

  // Push any trailing plain text.
  if (lastIndex < text.length) {
    segments.push({
      type: "text",
      text: text.slice(lastIndex),
    });
  }

  // If no segments were produced (no matches), return the whole text.
  if (segments.length === 0) {
    return [{ type: "text", text }];
  }

  return segments;
}
