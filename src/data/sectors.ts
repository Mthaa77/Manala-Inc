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

/**
 * A statute or regulator that applies to a sector. Used on the sector
 * detail page to give visitors a grounded, public-source picture of the
 * regulatory framework — no fabricated client work or proprietary
 * methodologies. `statute` is the short-form name (e.g. "Companies Act
 * 71 of 2008"); `regulator` is the enforcing body where applicable
 * (e.g. "CIPC"); `note` is one short clause describing the relevance
 * to the sector.
 */
export interface SectorRegulatorReference {
  statute: string;
  regulator?: string;
  note: string;
}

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

  /**
   * Sector-detail-page-only fields. Optional so the existing `/sectors`
   * hub cards continue to render with the original short data set if
   * these fields are absent; the `/sectors/[slug]` page reads them.
   */

  /** A longer (2-3 paragraph) narrative for the detail page hero. */
  longDescription?: string;
  /** How the firm's multidisciplinary structure maps to this sector. */
  howWeHelp?: string[];
  /** Public statutes / regulators that shape the sector. */
  regulatoryFramework?: SectorRegulatorReference[];
  /** 3-6 anonymised matter archetypes (no client names, no case results). */
  typicalMatters?: string[];
  /** 2-4 considerations the firm weighs when scoping a mandate here. */
  keyConsiderations?: string[];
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
    longDescription:
      "Corporate clients rarely arrive with a single, neatly categorised problem. A board reviewing a supplier dispute may also be exposed to employment liability, competition risk and a regulator enquiry — all arising from the same set of facts. Our multidisciplinary structure is designed for exactly this reality: advice that is coordinated across disciplines, sequenced for commercial effect, and free of the friction that comes from managing separate external advisers.\n\nWe work alongside in-house legal teams, company secretaries and boards — supplementing internal capacity where a matter requires specialist depth, and stepping in to lead where a matter requires independent external management. The engagement model is flexible: we can scope a single workstream, coordinate several, or operate as a coordinated external legal panel under a single point of contact.",
    howWeHelp: [
      "Coordinated governance, contracting and dispute preparedness under a single point of contact — no inter-firm handoffs.",
      "Specialist depth across employment, competition, litigation and public law mapped to the same commercial context.",
      "Board-ready advice that integrates legal risk with the operational and reputational realities of running a business.",
    ],
    regulatoryFramework: [
      {
        statute: "Companies Act 71 of 2008",
        regulator: "CIPC",
        note: "Director duties, governance, disclosure and transacting with stakeholders.",
      },
      {
        statute: "Labour Relations Act 66 of 1995",
        regulator: "CCMA / Labour Court",
        note: "Workforce risk that flows from corporate restructure, exit or restructuring.",
      },
      {
        statute: "Competition Act 89 of 1998",
        regulator: "Competition Commission",
        note: "Merger notification, prohibited practices and market conduct.",
      },
    ],
    typicalMatters: [
      "Governance review for a board navigating a contested shareholder question.",
      "Coordinated response to a regulator enquiry that engages multiple practice areas.",
      "Commercial contract dispute where employment and reputational exposure are intertwined.",
      "Restructuring advisory where workforce, contractual and regulatory angles all require sequencing.",
    ],
    keyConsiderations: [
      "Whether the matter engages a single discipline or several — and how to sequence advice across them.",
      "The governance and reporting expectations of the board, audit and risk committees.",
      "Regulatory exposure that may not be visible on the face of the immediate commercial question.",
      "The reputational weight of any public-facing step, including filings and litigation.",
    ],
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
    longDescription:
      "Public-sector work sits at the intersection of administrative law, procurement regulation and governance. The standard of procedural fairness is high, the documentary record is critical, and the consequences of an unlawful step can be both legal and political. We bring a coordinated view — administrative law depth, litigation readiness and forensic capability — to matters where any of those dimensions can determine the outcome.\n\nWe act for departments, state-owned entities and for private organisations that transact with the state. The work is governed at every stage by the constitutional and statutory framework that shapes public power, and by the reporting and accountability obligations that attach to public funds.",
    howWeHelp: [
      "Administrative-law depth paired with litigation and forensic capability — coordinated, not siloed.",
      "Procurement and governance advice grounded in the constitutional and statutory framework that shapes public power.",
      "Review-ready documentation and decision trails that anticipate judicial scrutiny.",
    ],
    regulatoryFramework: [
      {
        statute: "Promotion of Administrative Justice Act 3 of 2000",
        regulator: "Courts",
        note: "Lawfulness, procedural fairness and reasons for administrative decisions.",
      },
      {
        statute: "Public Finance Management Act 1 of 1999",
        regulator: "National Treasury",
        note: "Financial management, procurement and accountability for public entities.",
      },
      {
        statute: "Preferential Procurement Policy Framework Act 5 of 2000",
        regulator: "National Treasury",
        note: "Procurement policy framework for organs of state.",
      },
    ],
    typicalMatters: [
      "Review of an administrative decision where procedural fairness is contested.",
      "Procurement challenge engaging the constitutional and statutory framework.",
      "Regulatory enquiry response coordinated across legal and forensic workstreams.",
      "Governance advisory for an entity navigating reporting and accountability obligations.",
    ],
    keyConsiderations: [
      "The procedural-fairness standard that applies to the decision under review.",
      "The documentary record — what was decided, by whom, on what basis, and when.",
      "Reporting and accountability obligations attaching to public funds.",
      "The reputational and political weight of any public-facing step.",
    ],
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
    longDescription:
      "Regulated industries operate under a layer of sector-specific rules that sit on top of the general commercial law. A single commercial decision can engage a sector regulator, a competition angle, an employment dimension and a public-law question — all at once. Our structure is built for that reality: we coordinate across the disciplines that the regulatory environment actually engages, rather than parceling the matter out to separate advisers who each see only their slice.\n\nWe work with regulated businesses on compliance design, on disputes that engage regulators or tribunals, and on the engagement strategy itself — the way a business presents its position to a regulator, and the way it sequences its commercial and regulatory steps.",
    howWeHelp: [
      "A single coordinated view across competition, administrative and employment law as they apply to a regulated business.",
      "Compliance design that reflects the operational reality of the regulated business, not just the statute on the page.",
      "Regulator engagement strategy — what to say, when, and in what sequence.",
    ],
    regulatoryFramework: [
      {
        statute: "Competition Act 89 of 1998",
        regulator: "Competition Commission / Tribunal",
        note: "Merger notification, prohibited practices and market conduct.",
      },
      {
        statute: "Sector-specific statutes (e.g. NCA, sectoral licensing Acts)",
        regulator: "Sector regulators",
        note: "Licensing, conduct and reporting obligations vary by sector.",
      },
      {
        statute: "Promotion of Administrative Justice Act 3 of 2000",
        regulator: "Courts",
        note: "Review of regulator decisions and procedural fairness.",
      },
    ],
    typicalMatters: [
      "Compliance review against a sector-specific regime where multiple regulators have concurrent jurisdiction.",
      "Tribunal or regulator engagement strategy — sequencing, positioning and submissions.",
      "Dispute where a regulator decision also engages competition and employment dimensions.",
      "Pre-transaction screening for regulatory and competition exposure.",
    ],
    keyConsiderations: [
      "Which sector regulators have jurisdiction, and how their jurisdictions overlap.",
      "The sequence in which commercial and regulatory steps should be taken.",
      "The documentary and reporting obligations that attach to regulated status.",
      "The engagement strategy with the regulator — what to volunteer, what to defend.",
    ],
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
    longDescription:
      "Founders and growing businesses face legal questions that are no less complex than those of a large corporate — they just arrive with smaller balance sheets and tighter timelines. A founder dispute, an employment compliance gap, or a contract that turns sour can each derail a business at this stage. We scope and price our work for smaller organisations, without losing the depth that the underlying questions actually require.\n\nOur work for SMEs typically combines founder arrangements, employment compliance, contracting and the occasional commercial dispute — coordinated so that the legal layer supports growth rather than blocking it.",
    howWeHelp: [
      "Legal depth scoped and priced for SME realities — not a watered-down service.",
      "Coordinated founder, employment, contracting and dispute advice under a single relationship.",
      "Practical governance that scales with the business rather than locking it in bureaucracy.",
    ],
    regulatoryFramework: [
      {
        statute: "Companies Act 71 of 2008",
        regulator: "CIPC",
        note: "Founder arrangements, shareholder agreements and governance.",
      },
      {
        statute: "Labour Relations Act 66 of 1995",
        regulator: "CCMA",
        note: "Employment compliance and the disputes that scale with headcount.",
      },
      {
        statute: "Basic Conditions of Employment Act 75 of 1997",
        regulator: "Department of Employment and Labour",
        note: "Statutory floor for employment terms and conditions.",
      },
    ],
    typicalMatters: [
      "Founder agreement and shareholder arrangement at company formation or first funding round.",
      "Employment compliance review as headcount grows past key thresholds.",
      "Commercial contract dispute where cost-effective resolution is critical.",
      "Governance uplift as the business moves from founder-led to board-managed.",
    ],
    keyConsiderations: [
      "The stage of the business — founder-led, scaling, or maturing into formal governance.",
      "The cost-to-risk ratio: which risks are existential and which are manageable.",
      "The employment compliance posture as headcount grows.",
      "The contracting framework that will govern supplier and customer relationships.",
    ],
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
    longDescription:
      "For senior individuals, a legal question is rarely just a legal question. An employment exit, a restraint of trade dispute, or a fiduciary-duty claim carries personal, reputational and financial weight that the individual will live with for years. We work with discretion, with an explicit understanding of the commercial context, and with a bias toward resolution paths that protect the individual's long-term position.\n\nOur work for executives typically combines employment, contractual and litigation dimensions — sequenced so that each step preserves optionality rather than foreclosing it.",
    howWeHelp: [
      "Discreet advisory for senior individuals — confidentiality is structural, not incidental.",
      "Employment, contractual and litigation dimensions coordinated under a single relationship.",
      "Resolution paths weighted toward protecting long-term personal and professional position.",
    ],
    regulatoryFramework: [
      {
        statute: "Labour Relations Act 66 of 1995",
        regulator: "CCMA / Labour Court",
        note: "Unfair dismissal, unfair labour practice and senior-employee disputes.",
      },
      {
        statute: "Companies Act 71 of 2008",
        regulator: "CIPC / Courts",
        note: "Director duties, fiduciary obligations and personal exposure.",
      },
      {
        statute: "Law of contract (restraint of trade)",
        regulator: "Courts",
        note: "Enforceability and reasonableness of post-employment restraints.",
      },
    ],
    typicalMatters: [
      "Negotiated employment exit where package, references and restraint all require coordination.",
      "Restraint of trade dispute where enforceability and commercial reality both weigh.",
      "Fiduciary-duty question arising from a director role — exposure and defence.",
      "Reputation-sensitive dispute where the resolution path matters as much as the outcome.",
    ],
    keyConsiderations: [
      "The individual's long-term position — professional, reputational and financial.",
      "The confidentiality of the engagement and the resolution path.",
      "The interaction between employment, contractual and fiduciary dimensions.",
      "The sequence of steps that preserves optionality rather than foreclosing it.",
    ],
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
    longDescription:
      "Private individuals facing a significant legal question — an unfair dismissal, a civil claim, a review of an administrative decision — deserve the same strategic focus we bring to organisational clients. The financial stakes may be personal rather than corporate, but the legal questions are no less complex, and the consequences for the individual are often more acute.\n\nWe work with individuals on disputes that materially affect their work, their finances or their rights. The engagement is scoped to the individual's circumstances, with clear pricing and a clear-eyed view of the cost-to-benefit ratio at each stage.",
    howWeHelp: [
      "Strategic focus normally reserved for organisational clients, applied to individual disputes.",
      "Clear pricing and a clear-eyed view of cost-to-benefit at each stage.",
      "Coordination across employment, civil and administrative dimensions where a matter engages more than one.",
    ],
    regulatoryFramework: [
      {
        statute: "Labour Relations Act 66 of 1995",
        regulator: "CCMA / Labour Court",
        note: "Unfair dismissal and unfair labour practice disputes for individuals.",
      },
      {
        statute: "Promotion of Administrative Justice Act 3 of 2000",
        regulator: "Courts",
        note: "Review of administrative decisions that affect individual rights.",
      },
      {
        statute: "Law of contract and delict",
        regulator: "Courts",
        note: "Civil claims for breach of contract and wrongful conduct.",
      },
    ],
    typicalMatters: [
      "Unfair dismissal referral where the individual's livelihood is directly at stake.",
      "Civil claim where the financial stakes are personal and material.",
      "Review of an administrative decision affecting an individual right or benefit.",
      "Rights-based question where constitutional and statutory dimensions both engage.",
    ],
    keyConsiderations: [
      "The financial and personal stakes for the individual.",
      "The cost-to-benefit ratio at each stage of the dispute.",
      "The interaction between employment, civil and administrative dimensions.",
      "The individual's appetite for resolution versus litigation.",
    ],
  },
];

export function getSector(slug: string): Sector | undefined {
  return sectors.find((s) => s.slug === slug);
}
