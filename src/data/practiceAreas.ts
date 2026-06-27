export type PracticeAreaSlug =
  | "employment-law"
  | "competition-law"
  | "civil-litigation-adr"
  | "administrative-constitutional-law"
  | "forensic-investigations";

/**
 * Signature colour theme per practice area. Drives the icon container
 * background, hover glow, accent hairlines, gradient borders, and tag
 * colours so each card has its own jewel-tone identity.
 */
export type PracticeAreaTheme =
  | "teal"
  | "burgundy"
  | "amber"
  | "copper"
  | "forest";

export interface PracticeAreaFaq {
  question: string;
  answer: string;
}

export interface PracticeArea {
  slug: PracticeAreaSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  icon: "scale" | "gavel" | "landmark" | "fileSearch" | "shieldCheck" | "building";
  /** Signature colour theme for vibrant card differentiation. */
  theme: PracticeAreaTheme;
  summary: string;
  overview: string[];
  whoItsFor: string[];
  commonMatters: { title: string; description: string }[];
  approach: { step: string; title: string; description: string }[];
  faqs: PracticeAreaFaq[];
  relatedInsights: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: "employment-law",
    title: "Employment Law",
    shortTitle: "Employment",
    tagline: "Workplace disputes, executive appointments and CCMA representation.",
    icon: "scale",
    theme: "teal",
    summary:
      "Strategic employment law counsel for employers and employees across disciplinary processes, CCMA and Labour Court proceedings, restructuring and executive engagements.",
    overview: [
      "South Africa's labour law framework is complex, shaped by the country's constitutional commitment to fair labour practices and a detailed statutory regime including the Labour Relations Act, the Basic Conditions of Employment Act, and the Employment Equity Act.",
      "We assist corporate clients, SMEs, HR leaders and individuals in navigating workplace disputes, disciplinary processes, restructuring, and executive appointments with discretion and commercial clarity.",
      "Our approach combines practical risk management with an understanding of the operational realities faced by businesses in regulated and competitive sectors.",
    ],
    whoItsFor: [
      "Corporate employers and SMEs",
      "HR and people leaders",
      "Executives and senior employees",
      "Regulated businesses managing workplace compliance",
      "Employees facing unfair dismissal or unfair labour practice",
    ],
    commonMatters: [
      { title: "Unfair dismissal & unfair labour practices", description: "CCMA conciliation and arbitration, Labour Court review proceedings." },
      { title: "Disciplinary & incapacity processes", description: "Drafting charges, chairing enquiries, and managing performance and illness incapacity." },
      { title: "Restructuring & retrenchments", description: "Section 189 consultations, selection criteria and severance negotiation." },
      { title: "Employment contracts & policies", description: "Executive agreements, restraint of trade, remote work and disciplinary codes." },
      { title: "Executive appointments & exits", description: "Negotiated exits, fiduciary duties and post-employment obligations." },
      { title: "Workplace investigations", description: "Misconduct, harassment and whistleblower-aligned enquiries." },
    ],
    approach: [
      { step: "01", title: "Initial Assessment", description: "We review the facts, applicable instruments and procedural posture to identify risk and options." },
      { step: "02", title: "Strategy & Scope", description: "We agree a clear mandate, fee structure and communication plan before action is taken." },
      { step: "03", title: "Representation", description: "CCMA, bargaining council or Labour Court representation with focused, commercial advocacy." },
      { step: "04", title: "Resolution & Compliance", description: "Settlement, award enforcement or policy remediation to reduce future exposure." },
    ],
    faqs: [
      {
        question: "Do you represent both employers and employees?",
        answer:
          "Yes. We act for employers, executives and individual employees. A conflict check is completed before any matter is accepted to ensure there is no conflict of interest.",
      },
      {
        question: "What is the difference between the CCMA and the Labour Court?",
        answer:
          "The CCMA is a statutory dispute resolution body that handles most unfair dismissal and unfair labour practice disputes through conciliation and arbitration. The Labour Court deals with more complex matters including reviews, section 189 disputes above certain thresholds, and constitutional labour issues.",
      },
      {
        question: "How long do I have to refer an unfair dismissal dispute?",
        answer:
          "Generally, an unfair dismissal dispute must be referred to the CCMA or relevant bargaining council within 30 days of the date of dismissal. Different timeframes apply to certain unfair labour practice disputes. We recommend seeking advice promptly to preserve your rights.",
      },
      {
        question: "Can you help draft employment contracts and policies before a dispute arises?",
        answer:
          "Yes. Preventative work — contracts, policies, disciplinary codes and restructuring plans — is a significant part of our employment practice and often the most cost-effective way to manage workplace risk.",
      },
    ],
    relatedInsights: ["understanding-ccma-processes"],
    seo: {
      title: "Employment Lawyers Pretoria | CCMA & Labour Law",
      description:
        "Employment law attorneys in Menlyn Maine, Pretoria. CCMA representation, unfair dismissal, restructuring, executive appointments and workplace compliance.",
      keywords: ["employment lawyers Pretoria", "CCMA representation", "labour law attorneys", "unfair dismissal"],
    },
  },
  {
    slug: "competition-law",
    title: "Competition Law",
    shortTitle: "Competition",
    tagline: "Compliance, mergers and Competition Tribunal representation.",
    icon: "scale",
    theme: "amber",
    summary:
      "Competition law advisory and representation under the Competition Act 89 of 1998, covering prohibited practices, merger notification and Tribunal proceedings.",
    overview: [
      "The Competition Act 89 of 1998 regulates competition in South Africa, addressing mergers, prohibited practices such as cartel conduct and abuse of dominance, and market inquiries.",
      "We assist businesses in understanding their compliance obligations, navigating merger notification, and responding to investigations and Tribunal proceedings.",
      "Our work spans advisory, transactional and contentious competition matters, with an emphasis on practical risk management for companies operating in concentrated or regulated markets.",
    ],
    whoItsFor: [
      "Companies planning mergers or acquisitions",
      "Businesses in concentrated or regulated markets",
      "Regulated entities facing compliance reviews",
      "Parties responding to Competition Commission investigations",
      "Procurement-sensitive businesses",
    ],
    commonMatters: [
      { title: "Merger notification", description: "Assessing notifiability and preparing filings under the Competition Act." },
      { title: "Prohibited practices", description: "Cartel conduct, abuse of dominance and restrictive horizontal/vertical practices." },
      { title: "Compliance programmes", description: "Drafting and reviewing competition compliance policies and training." },
      { title: "Competition Tribunal hearings", description: "Representation in Tribunal proceedings and settlement agreements." },
      { title: "Leniency applications", description: "Corporate leniency for cartel-related conduct under the Commission's policy." },
      { title: "Market inquiry participation", description: "Submissions to Commission market inquiries and follow-on strategy." },
    ],
    approach: [
      { step: "01", title: "Notifiability & Risk Review", description: "We assess transaction structure, thresholds and competition risk at the outset." },
      { step: "02", title: "Filing & Engagement", description: "We prepare and submit notifications and engage with the Commission on your behalf." },
      { step: "03", title: "Tribunal Representation", description: "Where required, we represent clients in Tribunal hearings and related proceedings." },
      { step: "04", title: "Ongoing Compliance", description: "We support post-merger integration and standing compliance obligations." },
    ],
    faqs: [
      {
        question: "When does a merger need to be notified to the Competition Commission?",
        answer:
          "A merger is notifiable if it meets the financial thresholds set out in the Competition Act and is classified as an intermediate or large merger. The thresholds are adjusted periodically. We recommend assessing notifiability early in transaction planning.",
      },
      {
        question: "What are prohibited practices under the Competition Act?",
        answer:
          "Prohibited practices include restrictive horizontal and vertical practices (such as price-fixing and market allocation between competitors), abuse of dominance by a firm with market power, and certain forms of minimum resale price maintenance.",
      },
      {
        question: "What is corporate leniency?",
        answer:
          "The Competition Commission operates a corporate leniency policy that may offer immunity or reduced penalties to firms that self-report cartel conduct and cooperate with investigations, subject to specific conditions.",
      },
      {
        question: "Do you assist with compliance programmes?",
        answer:
          "Yes. We draft and review competition compliance policies, deliver training, and help embed compliance into commercial and procurement processes to reduce the risk of inadvertent contraventions.",
      },
    ],
    relatedInsights: ["competition-law-compliance"],
    seo: {
      title: "Competition Law Attorneys Pretoria | Mergers & Tribunal",
      description:
        "Competition law attorneys in Menlyn Maine, Pretoria. Merger notification, prohibited practices, compliance programmes and Competition Tribunal representation.",
      keywords: ["competition law attorneys Pretoria", "merger notification", "Competition Tribunal", "Competition Act"],
    },
  },
  {
    slug: "civil-litigation-adr",
    title: "Civil Litigation & ADR",
    shortTitle: "Litigation & ADR",
    tagline: "Commercial disputes, arbitration, mediation and court representation.",
    icon: "gavel",
    theme: "burgundy",
    summary:
      "Civil litigation and alternative dispute resolution across commercial, contractual and tribunal disputes, with representation in the High Court and before arbitral tribunals.",
    overview: [
      "Litigation is demanding. It calls for experience, decisive judgment and steady nerve — whether defending a hard-won commercial position or enforcing a right through the courts.",
      "We represent clients in commercial disputes in the High Court, Magistrates' Court, specialist tribunals and through alternative dispute resolution including arbitration and mediation.",
      "Our approach is strategically focused: we assess the merits and commercial value of any dispute early, pursue resolution where appropriate, and litigate decisively where required.",
    ],
    whoItsFor: [
      "Companies and business owners in commercial disputes",
      "Parties facing contractual breach or enforcement",
      "Clients involved in tribunal or arbitration proceedings",
      "Insurers and insured parties in coverage disputes",
      "Individuals in significant civil claims",
    ],
    commonMatters: [
      { title: "Commercial contract disputes", description: "Breach, interpretation and enforcement of commercial agreements." },
      { title: "High Court litigation", description: "Application and trial proceedings, including urgent and interlocutory relief." },
      { title: "Arbitration & mediation", description: "Domestic and institutional arbitration, mediation and structured settlement." },
      { title: "Debt recovery", description: "Liquidation, insolvency-linked recovery and judgment enforcement." },
      { title: "Property & municipal disputes", description: "Evictions, municipal claims and land-related litigation." },
      { title: "Tribunal proceedings", description: "Representation before the Special Tribunal and other statutory tribunals." },
    ],
    approach: [
      { step: "01", title: "Merits & Strategy", description: "We assess the strength of the claim or defence, prospects of success and commercial value." },
      { step: "02", title: "Pre-Litigation", description: "Demand letters, without-prejudice engagement and ADR pathways before court action." },
      { step: "03", title: "Litigation", description: "Pleadings, discovery, trial or application proceedings with clear cost management." },
      { step: "04", title: "Enforcement & Closure", description: "Execution of judgment, settlement implementation and post-litigation wrap-up." },
    ],
    faqs: [
      {
        question: "What is alternative dispute resolution (ADR)?",
        answer:
          "ADR refers to resolving disputes outside of court, typically through mediation, arbitration or conciliation. It can be faster, more private and more flexible than litigation, and is often appropriate for commercial disputes where the parties wish to preserve a working relationship.",
      },
      {
        question: "Will my matter definitely go to trial?",
        answer:
          "No. Many civil matters resolve through settlement or ADR before trial. We assess early whether negotiation, mediation or arbitration offers a better commercial outcome than contested litigation, and pursue the most appropriate path.",
      },
      {
        question: "How are litigation costs handled?",
        answer:
          "Litigation costs are governed by statute and court rules, with the general principle that the unsuccessful party contributes to the successful party's costs. We provide clear guidance on cost exposure as part of our strategy assessment and fee arrangement.",
      },
      {
        question: "Can you act in urgent matters?",
        answer:
          "Yes. We are able to act in urgent applications, including interdicts and preservation orders, subject to capacity and conflict clearance. Urgent matters should be flagged as such at the outset of your enquiry.",
      },
    ],
    relatedInsights: ["before-civil-litigation"],
    seo: {
      title: "Civil Litigation Attorneys Pretoria | ADR & Commercial Disputes",
      description:
        "Civil litigation and ADR attorneys in Menlyn Maine, Pretoria. High Court representation, commercial disputes, arbitration, mediation and tribunal proceedings.",
      keywords: ["civil litigation attorneys Pretoria", "commercial dispute lawyers", "arbitration", "mediation", "High Court"],
    },
  },
  {
    slug: "administrative-constitutional-law",
    title: "Administrative & Constitutional Law",
    shortTitle: "Public Law",
    tagline: "Administrative action review, procurement and constitutional matters.",
    icon: "landmark",
    theme: "forest",
    summary:
      "Administrative and constitutional law advisory and litigation, including review of administrative action under PAJA, procurement disputes and constitutional challenges.",
    overview: [
      "South Africa's constitutional and administrative law framework empowers individuals and businesses to challenge unlawful, unreasonable or procedurally unfair administrative action.",
      "We assist clients in reviewing administrative decisions under the Promotion of Administrative Justice Act (PAJA), procurement and tender disputes, and matters engaging constitutional rights.",
      "Our work supports regulated businesses, procurement participants and parties affected by state action in holding public bodies to lawful and rational decision-making.",
    ],
    whoItsFor: [
      "Businesses affected by administrative decisions",
      "Procurement participants and tenderers",
      "Regulated entities in licensing and compliance",
      "Parties challenging state action",
      "Public-sector-adjacent organisations",
    ],
    commonMatters: [
      { title: "Review of administrative action", description: "PAJA reviews of unlawful, unreasonable or procedurally unfair decisions." },
      { title: "Procurement & tender disputes", description: "Tender awards, review of procurement decisions and debarment challenges." },
      { title: "Licensing & regulatory", description: "Decisions of regulators, licensing authorities and statutory bodies." },
      { title: "Constitutional challenges", description: "Direct and indirect challenges engaging constitutional rights." },
      { title: "State liability & claims", description: "Claims against state departments and municipalities." },
      { title: "Municipal litigation", description: "Disputes with local government including rates, services and by-laws." },
    ],
    approach: [
      { step: "01", title: "Decision Review", description: "We examine the administrative decision, its legal basis and procedural fairness." },
      { step: "02", title: "Grounds & Strategy", description: "We identify grounds of review under PAJA or constitutional principles and assess remedies." },
      { step: "03", title: "Pre-Litigation Engagement", description: "We engage the decision-maker where appropriate to seek resolution without court action." },
      { step: "04", title: "Court Proceedings", description: "Review applications, urgent interdicts and constitutional litigation where required." },
    ],
    faqs: [
      {
        question: "What is PAJA?",
        answer:
          "The Promotion of Administrative Justice Act 3 of 2000 gives effect to the constitutional right to administrative action that is lawful, reasonable and procedurally fair. It sets out the grounds on which administrative action may be reviewed and the remedies available.",
      },
      {
        question: "How long do I have to review an administrative decision?",
        answer:
          "Under PAJA, review proceedings must generally be instituted without unreasonable delay and no more than 180 days after the applicant became aware of the decision, subject to certain exceptions. Prompt advice is essential.",
      },
      {
        question: "Can you help with a tender or procurement dispute?",
        answer:
          "Yes. Procurement disputes — including challenges to tender awards and review of procurement decisions — are a significant part of our public law practice. We assess the merits and pursue review where the decision was unlawful or procedurally unfair.",
      },
      {
        question: "What is the difference between PAJA review and a constitutional challenge?",
        answer:
          "PAJA reviews challenge administrative action on grounds of lawfulness, reasonableness and procedural fairness. Constitutional challenges engage rights under the Bill of Rights and may be brought directly where PAJA does not provide an adequate remedy.",
      },
    ],
    relatedInsights: [],
    seo: {
      title: "Administrative & Constitutional Law Attorneys Pretoria | PAJA",
      description:
        "Administrative and constitutional law attorneys in Menlyn Maine, Pretoria. PAJA reviews, procurement disputes, regulatory decisions and constitutional litigation.",
      keywords: ["administrative law attorneys Pretoria", "constitutional law", "PAJA review", "procurement disputes"],
    },
  },
  {
    slug: "forensic-investigations",
    title: "Independent Forensic Investigations",
    shortTitle: "Forensics",
    tagline: "Independent investigations into misconduct, fraud and governance failures.",
    icon: "fileSearch",
    theme: "copper",
    summary:
      "Independent forensic investigations into fraud, misconduct and governance failures, combining legal analysis with structured fact-finding to support disciplinary, civil or regulatory outcomes.",
    overview: [
      "Independent forensic investigations require both legal rigour and structured fact-finding — collecting, preserving and analysing evidence in a manner that can withstand scrutiny in disciplinary, civil, tribunal or regulatory proceedings.",
      "We conduct investigations into fraud, financial misconduct, procurement irregularities, harassment and broader governance failures, with discretion and independence.",
      "Our integrated legal and financial perspective is particularly valuable where misconduct spans accounting, procurement and legal compliance dimensions.",
    ],
    whoItsFor: [
      "Boards and audit committees",
      "State-owned entities and municipalities",
      "Corporate compliance and risk functions",
      "Procurement-sensitive organisations",
      "Parties subject to regulatory or tribunal scrutiny",
    ],
    commonMatters: [
      { title: "Fraud & financial misconduct", description: "Investigation of misappropriation, falsification and financial irregularities." },
      { title: "Procurement irregularities", description: "Tender manipulation, supplier collusion and supply-chain breaches." },
      { title: "Governance failures", description: "Breach of fiduciary duty, conflict of interest and board-level enquiries." },
      { title: "Workplace misconduct", description: "Harassment, corruption and whistleblower-aligned investigations." },
      { title: "Asset tracing", description: "Identification and preservation of assets linked to misconduct." },
      { title: "Regulatory & tribunal support", description: "Investigation outputs supporting SIU, Tribunal or regulatory proceedings." },
    ],
    approach: [
      { step: "01", title: "Scoping & Mandate", description: "We define the investigation scope, independence parameters and reporting lines." },
      { step: "02", title: "Evidence Collection", description: "Structured interviews, document review and preservation of evidence." },
      { step: "03", title: "Analysis & Findings", description: "Legal and financial analysis to establish facts and assess implications." },
      { step: "04", title: "Reporting & Action", description: "Confidential reporting supporting disciplinary, civil or regulatory outcomes." },
    ],
    faqs: [
      {
        question: "What makes an investigation 'independent'?",
        answer:
          "An independent investigation is conducted by a party free from conflicts of interest with the subject matter and the individuals involved. Independence strengthens the credibility and defensibility of findings, particularly where outcomes may be contested.",
      },
      {
        question: "Are investigation findings confidential?",
        answer:
          "Investigation processes and findings are handled with strict confidentiality, subject to legal obligations such as reporting requirements, regulatory requests, or court orders. The scope of confidentiality is defined as part of the mandate.",
      },
      {
        question: "Can investigation outputs be used in court or tribunals?",
        answer:
          "When properly conducted with attention to evidence preservation and procedural fairness, investigation outputs can support disciplinary proceedings, civil claims, tribunal matters and regulatory engagements. We structure investigations with downstream use in mind.",
      },
      {
        question: "How does the integrated legal and financial perspective help?",
        answer:
          "Misconduct frequently spans accounting, procurement and legal compliance dimensions. Our multidisciplinary approach allows us to identify and assess conduct that a purely legal or purely accounting review might miss, producing more complete and useful findings.",
      },
    ],
    relatedInsights: [],
    seo: {
      title: "Forensic Investigation Lawyers Pretoria | Fraud & Governance",
      description:
        "Independent forensic investigation attorneys in Menlyn Maine, Pretoria. Fraud, financial misconduct, procurement irregularities and governance investigations.",
      keywords: ["forensic investigation lawyers Pretoria", "fraud investigation", "governance investigations", "procurement irregularities"],
    },
  },
];

export function getPracticeArea(slug: string): PracticeArea | undefined {
  return practiceAreas.find((p) => p.slug === slug);
}

export function getRelatedPracticeAreas(slug: PracticeAreaSlug): PracticeArea[] {
  return practiceAreas.filter((p) => p.slug !== slug);
}
