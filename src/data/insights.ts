export interface InsightPullQuote {
  /** The quote text (no surrounding quotation marks). */
  quote: string;
  /** Optional attribution line, e.g. "Editorial perspective". */
  attribution?: string;
  /** Insert the quote AFTER this paragraph index (0-based). */
  afterParagraph: number;
}

export interface Insight {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /**
   * Hardcoded reading-time label (e.g. "6 min read").
   *
   * @deprecated Since Round 4 (Task 7) the UI computes reading time
   *   dynamically from `content` via `estimateReadingTime()` in
   *   `src/lib/reading-time.ts`. This field is retained on the type
   *   for backward compatibility with any external consumers, but is
   *   no longer read by any UI surface. To remove in a future major
   *   version once all data migrations are complete.
   */
  readingTime: string;
  date: string;
  author: string;
  // Content is placeholder editorial copy — not legal advice
  content: string[];
  /**
   * Optional inline editorial pull-quotes inserted between paragraphs.
   * Voice is structural / methodological — never attributes a quote to
   * a named individual.
   */
  pullQuotes?: InsightPullQuote[];
  /**
   * Optional 3-5 bullet points summarising the article's key takeaways.
   * Rendered as a styled callout near the top of the article body so
   * scanners can orient before reading the full piece.
   */
  keyTakeaways?: string[];
  practiceArea?: string;
  published: boolean;
}

export const insights: Insight[] = [
  {
    slug: "understanding-ccma-processes",
    title: "Understanding CCMA processes for employers and employees",
    excerpt:
      "A practical overview of how disputes move through the CCMA — from referral through conciliation to arbitration — and what parties can do to prepare.",
    category: "Employment Law",
    readingTime: "9 min read",
    date: "2025-01-15",
    author: "Manala & Co Incorporated",
    practiceArea: "employment-law",
    published: true,
    keyTakeaways: [
      "The CCMA is the default forum for most unfair dismissal and unfair labour practice disputes — referral is free and parties may represent themselves.",
      "Strict deadlines apply: 30 days from dismissal for unfair dismissal, 90 days for unfair labour practices. Late referrals require condonation, which is not granted lightly.",
      "Most disputes resolve at conciliation — preparation for this informal stage is often more valuable than preparation for arbitration.",
      "Legal representation at arbitration is at the commissioner's discretion under section 138(3) of the LRA; parties should not assume it will be permitted.",
      "Arbitration awards are final and binding with no merits-based appeal — the only avenue is a narrow review to the Labour Court under section 145.",
    ],
    content: [
      "The Commission for Conciliation, Mediation and Arbitration (CCMA) is South Africa's primary statutory dispute resolution body for individual labour disputes. Established under the Labour Relations Act 66 of 1995 (the LRA), the CCMA is the first forum a party will engage for most unfair dismissal and unfair labour practice disputes. It is designed to be accessible, informal and expedient — parties may represent themselves, proceedings are conducted in plain language, and there is no fee to refer a dispute.",
      "The CCMA's jurisdiction covers disputes arising under the LRA — including unfair dismissal (section 185), unfair labour practices (section 186), and certain organisational rights disputes. Disputes that fall outside the LRA, or that involve collective bargaining councils with their own dispute resolution machinery, are generally directed elsewhere. Matters involving alleged automatically unfair dismissals (section 187) or large-scale retrenchment consultations (section 189) may be referred to the Labour Court rather than the CCMA, depending on the remedy sought.",
      "A dispute typically begins with a referral — the LRA Form 7.19, lodged with the CCMA within the prescribed timeframes. For unfair dismissal, the referral period is 30 days from the date of dismissal. For unfair labour practices, the period is 90 days from the date of the act or omission giving rise to the dispute. These periods are strict: a late referral will be dismissed unless the CCMA grants condonation.",
      "Condonation is the CCMA's mechanism for excusing a late referral on application by the referring party. The commissioner applies a test developed through Labour Court jurisprudence: the degree of delay, the reasons for it, the prospect of success on the merits, the importance of the case to the party, and any prejudice to the responding party. A bare assertion that the referral was delayed by oversight is seldom sufficient — a detailed, honest explanation is essential.",
      "Once a referral is accepted, the CCMA schedules a conciliation hearing — typically within 30 days. Conciliation is informal and without prejudice: a commissioner facilitates a discussion between the parties, explores settlement options, and may make recommendations. Anything said in conciliation cannot be used in later proceedings if the matter does not settle. The majority of referred disputes are resolved at conciliation — which is why preparation for this stage is often more valuable than preparation for arbitration.",
      "If conciliation does not resolve the dispute, the commissioner issues a certificate of non-resolution (often called a \"section 191(5) certificate\") and the matter proceeds to arbitration — for disputes that fall within the CCMA's jurisdiction. At arbitration, both parties present evidence and argument under oath, witnesses may be cross-examined, and the commissioner issues a binding, written award.",
      "Legal representation at CCMA arbitration is not automatic. Section 138(3) of the LRA gives the commissioner discretion to allow legal representation if the commissioner is satisfied that it is necessary to achieve a fair process — typically because the dispute involves complex legal or factual issues. In practice, representation by trade union officials or employee representatives is common, and representation by attorneys or advocates is permitted in more complex matters. Parties should not assume representation will be allowed and should prepare to present their own case if necessary.",
      "The commissioner must issue the arbitration award within 14 days of the conclusion of the arbitration (section 138(7)). The award is final and binding on both parties, and is enforceable in the same manner as a Labour Court judgment. A party that is dissatisfied with the outcome cannot appeal the award on the merits — the LRA provides no appeal mechanism from CCMA arbitration. The only avenue is review.",
      "Review to the Labour Court is governed by section 145 of the LRA. The grounds are narrow and do not permit the court to reconsider the merits of the dispute: the court may set aside the award only if the commissioner committed misconduct in relation to the arbitration, committed a gross irregularity in the conduct of the proceedings, or exceeded their powers. The test applied by the Labour Court is whether the award is one that a reasonable decision-maker could not have reached — a deferential standard that means most awards survive review.",
      "Costs at the CCMA are discretionary and comparatively rare. Section 138(10) allows a commissioner to make an award for costs, but the CCMA's general approach is that each party bears its own costs — reflecting the body's design as an accessible forum where parties are not deterred from pursuing legitimate disputes by the fear of an adverse costs order. Costs may be awarded where a party has acted vexatiously or where a referral was clearly without merit.",
      "For employers, the most effective CCMA strategy begins long before the referral: clear policies, procedurally fair disciplinary processes, and contemporaneous documentation significantly improve prospects at conciliation and arbitration. A well-documented disciplinary process — with written notices, recorded hearings, and reasoned outcomes — is the single strongest factor in defending an unfair dismissal referral.",
      "For employees, the key considerations are timing (referrals must be made within the statutory period), evidence (documents and witness accounts should be preserved early), and whether legal representation is permitted at arbitration. Employees should also consider whether the relief sought — reinstatement, re-employment, or compensation — is appropriate to their circumstances, as this affects how the dispute is framed at referral.",
      "This article is general information only and does not constitute legal advice. Specific disputes should be discussed with a legal professional following a conflict check and formal mandate.",
    ],
    pullQuotes: [
      {
        quote:
          "The most effective CCMA strategy begins long before the referral — not in the hearing room.",
        attribution: "Editorial perspective",
        afterParagraph: 4,
      },
      {
        quote:
          "The CCMA's deferential review standard means most arbitration awards survive — preparation for arbitration is preparation for the final word.",
        attribution: "Editorial perspective",
        afterParagraph: 8,
      },
    ],
  },
  {
    slug: "competition-law-compliance",
    title: "Competition law compliance: what businesses need to know",
    excerpt:
      "An introduction to the Competition Act's core prohibitions, merger notification thresholds, and the practical compliance steps businesses can take.",
    category: "Competition Law",
    readingTime: "7 min read",
    date: "2025-02-10",
    author: "Manala & Co Incorporated",
    practiceArea: "competition-law",
    published: true,
    keyTakeaways: [
      "The Competition Act 89 of 1998 prohibits restrictive practices (cartels, price-fixing, market allocation) and abuse of dominance by firms with market power.",
      "Mergers above defined financial thresholds must be notified to the Competition Commission before implementation — failure to notify can render a transaction void.",
      "Practical compliance rests on three pillars: a tailored compliance policy, regular team training, and pre-transaction screening.",
      "The Commission's corporate leniency policy can offer immunity or reduced penalties to firms that self-report cartel conduct early.",
    ],
    content: [
      "The Competition Act 89 of 1998 is the primary statute governing competition in South Africa. It prohibits anti-competitive conduct, regulates mergers above certain thresholds, and establishes the Competition Commission, Competition Tribunal and Competition Appeal Court.",
      "The Act's core prohibitions fall into two categories: restrictive practices (horizontal and vertical) and abuse of dominance. Restrictive horizontal practices include agreements between competitors to fix prices, divide markets, or collude on tendering. Abuse of dominance occurs where a firm with market power engages in exclusionary or exploitative conduct.",
      "Merger notification is required where a transaction meets defined financial thresholds. Small mergers generally do not require notification, while intermediate and large mergers must be notified to the Commission before implementation. Failing to notify a notifiable merger can result in penalties and the transaction being declared void.",
      "For businesses, practical compliance starts with three steps. First, a competition compliance policy tailored to the firm's industry and risk profile. Second, regular training for commercial, sales and procurement teams on prohibited conduct. Third, pre-transaction screening for merger notification obligations.",
      "The Commission also operates a corporate leniency policy, which may offer immunity or reduced penalties to firms that self-report cartel conduct and cooperate with investigations. The availability of leniency depends on the timing of self-reporting and the firm's position in the alleged cartel.",
      "This article is general information only and does not constitute legal advice. Compliance programmes and transaction assessments should be undertaken with professional legal advice.",
    ],
    pullQuotes: [
      {
        quote:
          "Practical compliance starts with three steps: policy, training, and pre-transaction screening.",
        attribution: "Editorial perspective",
        afterParagraph: 3,
      },
    ],
  },
  {
    slug: "before-civil-litigation",
    title: "What happens before civil litigation reaches court",
    excerpt:
      "Most commercial disputes never reach a trial. Here is what typically happens in the pre-litigation phase — and why early strategy matters.",
    category: "Civil Litigation & ADR",
    readingTime: "5 min read",
    date: "2025-03-05",
    author: "Manala & Co Incorporated",
    practiceArea: "civil-litigation-adr",
    published: true,
    keyTakeaways: [
      "Most commercial disputes are resolved — or shaped — during the pre-litigation phase, not at trial.",
      "The formal demand letter and the recipient's response often determine whether a matter proceeds to court or settles.",
      "Mediation and arbitration are credible alternatives to court: mediation facilitates settlement; arbitration produces a binding award privately.",
      "Motion proceedings (affidavits) suit common-cause facts; action proceedings (pleadings and oral evidence) suit contested facts.",
      "Early evidence preservation and strategic procedural choices are difficult to reverse once litigation is instituted.",
    ],
    content: [
      "Civil litigation is often associated with courtroom drama, but the reality is that most commercial disputes are resolved — or at least shaped — long before a trial date is set. The pre-litigation phase is where strategy, evidence preservation and commercial judgement matter most.",
      "The process typically begins with a formal demand or letter of claim, setting out the legal and factual basis of the claim and the relief sought. The recipient's response — whether admission, denial, or counter-proposal — often determines whether the matter proceeds to court or resolves through negotiation.",
      "Where negotiation does not resolve the dispute, parties may consider alternative dispute resolution. Mediation involves a neutral facilitator who helps the parties reach a mutually acceptable settlement. Arbitration is a more formal process in which an arbitrator hears evidence and issues a binding award, often faster and more private than court litigation.",
      "If litigation becomes necessary, the next steps depend on the nature of the dispute. Motion proceedings (based on affidavits) are used where the facts are common cause. Action proceedings (based on pleadings and oral evidence) are used where factual disputes must be tested at trial. The choice of procedure affects cost, timing and strategy.",
      "Throughout this phase, evidence preservation is critical. Documents should be collected and preserved early, witnesses identified, and communications managed with litigation in mind. Once proceedings are instituted, the rules of court govern disclosure and procedure, and early strategic decisions become harder to reverse.",
      "This article is general information only and does not constitute legal advice. Specific disputes should be discussed with a legal professional following a conflict check and formal mandate.",
    ],
    pullQuotes: [
      {
        quote:
          "Most commercial disputes are resolved — or at least shaped — long before a trial date is set.",
        attribution: "Editorial perspective",
        afterParagraph: 0,
      },
      {
        quote:
          "Evidence preservation is critical. Once proceedings are instituted, early strategic decisions become harder to reverse.",
        attribution: "Editorial perspective",
        afterParagraph: 4,
      },
    ],
  },
  {
    slug: "the-value-of-integrated-legal-financial-counsel",
    title: "The value of integrated legal and financial counsel",
    excerpt:
      "Why a multidisciplinary approach — combining legal analysis with financial perspective — produces better outcomes for businesses facing complex disputes.",
    category: "Firm Perspective",
    readingTime: "4 min read",
    date: "2025-03-20",
    author: "Manala & Co Incorporated",
    published: true,
    keyTakeaways: [
      "Legal problems rarely arrive in isolation — workplace, procurement and forensic matters routinely span both legal and financial dimensions.",
      "A multidisciplinary team assesses legal merits, financial dimensions and commercial implications together, rather than fragmenting advice across separate advisers.",
      "Integration is most valuable in forensic investigations, restructuring, and complex commercial disputes where financial evidence and legal liability intersect.",
      "Coherent advice reduces duplication, delay and contradiction — and produces recommendations clients can act on directly.",
    ],
    content: [
      "Legal problems rarely arrive in isolation. A workplace dispute may carry accounting implications. A procurement challenge may turn on financial thresholds. A forensic investigation may require both legal analysis and structured financial review.",
      "Manala & Co Incorporated is structured as a multidisciplinary practice, combining legal counsel with financial and accounting perspective. This integration is not a marketing convenience — it reflects the reality that the matters clients face frequently span both disciplines.",
      "For clients, the practical benefit is coherence. A single team can assess a matter's legal merits, financial dimensions and commercial implications together, rather than fragmenting advice across separate professional advisers who may not coordinate.",
      "This approach is particularly valuable in forensic investigations, restructuring, and complex commercial disputes — contexts where financial evidence, accounting treatment and legal liability intersect.",
      "This article is general information only and does not constitute legal advice.",
    ],
    pullQuotes: [
      {
        quote:
          "Legal problems rarely arrive in isolation — and the advice that addresses them shouldn't either.",
        attribution: "Editorial perspective",
        afterParagraph: 0,
      },
    ],
  },
];

export function getInsight(slug: string): Insight | undefined {
  return insights.find((i) => i.slug === slug);
}

export function getPublishedInsights(): Insight[] {
  return insights.filter((i) => i.published);
}

export function getRelatedInsights(slug?: string): Insight[] {
  if (!slug) return getPublishedInsights().slice(0, 3);
  return insights.filter((i) => i.practiceArea === slug && i.published);
}
