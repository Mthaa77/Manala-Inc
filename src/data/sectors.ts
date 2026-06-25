import type { PracticeAreaSlug } from "./practiceAreas";

/**
 * Sector icon names — kept as a string union so the data file stays
 * serialisable and the icon mapping lives in the component layer
 * (next to its lucide-react import).
 */
export type SectorIcon =
  | "Building2"
  | "Landmark"
  | "ShieldCheck"
  | "Briefcase"
  | "UserCheck"
  | "Scale";

export interface Sector {
  /** URL-friendly identifier (also used for the `#sector-{slug}` anchor). */
  slug: string;
  /** Display name, used as the card heading. */
  name: string;
  /** Short brass-coloured subtitle below the name. */
  tagline: string;
  /** One-paragraph narrative for the card body. */
  description: string;
  /** Lucide icon name, resolved in the component layer. */
  icon: SectorIcon;
  /** Typical legal / business challenges clients in this sector face. */
  challenges: string[];
  /** Practice areas most commonly engaged for this sector. */
  relevantPractices: PracticeAreaSlug[];
  /** SEO-targeted description for meta tags and structured data. */
  seoDescription: string;
}

export const sectors: Sector[] = [
  {
    slug: "corporate-and-commercial",
    name: "Corporate & Commercial",
    tagline: "Boards, executives and operating businesses.",
    description:
      "We assist corporate clients and operating businesses with the legal fabric of running a company — governance, contracting, regulatory exposure and dispute preparedness — coordinated across our disciplines rather than siloed by department.",
    icon: "Building2",
    challenges: [
      "Corporate governance and director duties",
      "Commercial contracting and supplier risk",
      "Regulatory exposure across multiple regimes",
      "Dispute preparedness and response readiness",
    ],
    relevantPractices: [
      "employment-law",
      "competition-law",
      "civil-litigation-adr",
    ],
    seoDescription:
      "Legal support for corporate and commercial clients in Pretoria — governance, contracting, regulatory exposure and dispute preparedness delivered by one coordinated multidisciplinary team.",
  },
  {
    slug: "public-sector-and-soes",
    name: "Public Sector & State-Owned Entities",
    tagline: "Departments, entities and procurement-facing organisations.",
    description:
      "We support public-sector bodies, state-owned entities and organisations that transact with the state — advising on procurement reviews, administrative decisions and regulatory investigations where procedural fairness and lawful conduct are paramount.",
    icon: "Landmark",
    challenges: [
      "Procurement reviews and tender challenges",
      "Lawfulness of administrative decisions",
      "Regulatory investigations and enquiries",
      "Governance and reporting obligations",
    ],
    relevantPractices: [
      "administrative-constitutional-law",
      "civil-litigation-adr",
      "forensic-investigations",
    ],
    seoDescription:
      "Legal advisory for South African public-sector bodies, state-owned entities and procurement-facing organisations — PAJA reviews, procurement disputes, regulatory investigations and governance support.",
  },
  {
    slug: "regulated-industries",
    name: "Regulated Industries",
    tagline: "Businesses operating under sector-specific regimes.",
    description:
      "We advise regulated businesses on compliance with sector-specific regimes, on disputes that engage regulators, and on engagement strategies with regulatory authorities — bringing competition, administrative and employment law into a single coordinated view.",
    icon: "ShieldCheck",
    challenges: [
      "Compliance with sector-specific regulation",
      "Disputes engaging regulators or tribunals",
      "Regulatory engagement and submissions",
      "Cross-disciplinary exposure management",
    ],
    relevantPractices: [
      "competition-law",
      "administrative-constitutional-law",
      "employment-law",
    ],
    seoDescription:
      "Legal support for regulated industries in South Africa — compliance, regulatory disputes, tribunal proceedings and regulator engagement, coordinated across competition, public and employment law.",
  },
  {
    slug: "entrepreneurs-and-smes",
    name: "Entrepreneurs & SMEs",
    tagline: "Founders and growing businesses.",
    description:
      "We assist entrepreneurs and small-to-medium enterprises with the legal questions that shape growth — founder arrangements, employment compliance and the commercial disputes that emerge as a business scales — priced and scoped for smaller organisations.",
    icon: "Briefcase",
    challenges: [
      "Founder agreements and shareholder arrangements",
      "Employment compliance and workforce risk",
      "Commercial disputes and contract enforcement",
      "Governance as the business matures",
    ],
    relevantPractices: [
      "employment-law",
      "civil-litigation-adr",
      "forensic-investigations",
    ],
    seoDescription:
      "Legal support for entrepreneurs and SMEs in Pretoria — founder agreements, employment compliance, commercial disputes and governance, scoped and priced for growing businesses.",
  },
  {
    slug: "executives-and-senior-professionals",
    name: "Executives & Senior Professionals",
    tagline: "Senior individuals with high-stakes personal exposure.",
    description:
      "We advise executives and senior professionals on the legal questions that arrive at the intersection of role and reputation — employment exits, restraint of trade and fiduciary duties — with discretion and an understanding of the commercial weight these matters carry.",
    icon: "UserCheck",
    challenges: [
      "Negotiated employment exits and packages",
      "Restraint of trade and post-employment obligations",
      "Fiduciary duties and director exposure",
      "Reputation-sensitive dispute resolution",
    ],
    relevantPractices: ["employment-law", "civil-litigation-adr"],
    seoDescription:
      "Legal advisory for executives and senior professionals in South Africa — employment exits, restraint of trade, fiduciary duties and reputation-sensitive disputes handled with discretion.",
  },
  {
    slug: "individuals-in-disputes",
    name: "Individuals in Disputes",
    tagline: "Private individuals facing significant legal questions.",
    description:
      "We assist individuals navigating disputes that materially affect their work, finances or rights — unfair dismissal, civil claims and reviews of administrative decisions — with the same strategic focus we bring to organisational clients.",
    icon: "Scale",
    challenges: [
      "Unfair dismissal and workplace disputes",
      "Civil claims and contractual disputes",
      "Administrative decision reviews",
      "Rights-based and constitutional questions",
    ],
    relevantPractices: [
      "employment-law",
      "civil-litigation-adr",
      "administrative-constitutional-law",
    ],
    seoDescription:
      "Legal support for individuals in disputes in Pretoria — unfair dismissal, civil claims and administrative reviews, delivered with the same strategic focus the firm brings to organisational clients.",
  },
];

export function getSector(slug: string): Sector | undefined {
  return sectors.find((s) => s.slug === slug);
}
