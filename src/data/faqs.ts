/**
 * Controlled vocabulary for FAQ topic tagging.
 *
 * Topics are intentionally coarse so that each chip on the FAQ filter row
 * maps to a meaningful cluster of questions. New topics should be added
 * sparingly — when a question doesn't cleanly fit any existing topic, use
 * "General" rather than introducing a new category.
 *
 * Display order matters: this array drives the order in which topic chips
 * render in the FaqSearch filter row.
 */
export const FAQ_TOPICS = [
  "Fees & Billing",
  "Engagement & Mandate",
  "Process & Timelines",
  "Confidentiality & Privacy",
  "Practice Areas",
  "General",
] as const;

export type FaqTopic = (typeof FAQ_TOPICS)[number];

export interface FaqItem {
  question: string;
  answer: string;
  /**
   * Controlled-vocabulary topic used by the FAQ topic filter on
   * /fees-and-process. Drives both UX (chip filter) and the chip order,
   * which is derived from FAQ_TOPICS.
   */
  topic: FaqTopic;
}

export interface FaqCategory {
  category: string;
  items: FaqItem[];
}

export const generalFaqs: FaqItem[] = [
  {
    question: "How do I engage Manala & Co Incorporated for a legal matter?",
    answer:
      "The first step is to submit an enquiry through our contact form or call our office. We will conduct a conflict check and arrange an initial consultation to assess your matter. Formal representation begins only once a mandate and fee arrangement are agreed in writing.",
    topic: "Engagement & Mandate",
  },
  {
    question: "Do you offer a free initial consultation?",
    answer:
      "Our initial consultation process and any associated fees depend on the nature and complexity of the matter. We are transparent about fee arrangements from the outset and will confirm any consultation fee before the meeting.",
    topic: "Fees & Billing",
  },
  {
    question: "Is the information I send through the website confidential?",
    answer:
      "Please do not send confidential documents, privileged material, or sensitive case facts through this website. Until a conflict check and formal mandate are completed, information you submit is not treated as privileged. We will arrange a secure channel for sensitive information once a mandate is confirmed.",
    topic: "Confidentiality & Privacy",
  },
  {
    question: "What areas of law does the firm practice?",
    answer:
      "We practice across employment law, competition law, civil litigation and ADR, administrative and constitutional law, and independent forensic investigations. Our multidisciplinary approach also integrates financial and accounting perspective where relevant.",
    topic: "Practice Areas",
  },
  {
    question: "Where is the firm located?",
    answer:
      "We are based at Park Lane West, 180 Amarand Avenue, Menlyn Maine, Waterkloof, Pretoria. Our office hours are Monday to Friday 08:00–17:00, and Saturdays by appointment.",
    topic: "General",
  },
  {
    question: "Can you guarantee the outcome of my matter?",
    answer:
      "No. No attorney can ethically guarantee a particular outcome in a legal matter. We provide honest, evidence-based assessments of prospects and pursue matters strategically, but legal outcomes depend on facts, law, and the decisions of courts, tribunals and opposing parties.",
    topic: "Engagement & Mandate",
  },
];

export const feesFaqs: FaqItem[] = [
  {
    question: "How are your fees structured?",
    answer:
      "Our fee arrangements depend on the nature, complexity and urgency of the matter. We offer scope-based, fixed-fee, hourly, and matter-based billing depending on what is most appropriate. All fee arrangements are confirmed in a written mandate before work begins.",
    topic: "Fees & Billing",
  },
  {
    question: "Do you offer 'no win, no fee' arrangements?",
    answer:
      "Contingency fee arrangements may be available only in matters where permitted by South African law (principally under the Contingency Fees Act) and are always subject to a written agreement. We do not offer blanket contingency arrangements across all practice areas.",
    topic: "Fees & Billing",
  },
  {
    question: "What are disbursements?",
    answer:
      "Disbursements are out-of-pocket expenses incurred on your behalf — such as sheriff fees, court filing fees, counsel's fees, and search fees. These are billed separately from professional fees and are explained in the mandate.",
    topic: "Fees & Billing",
  },
  {
    question: "Will I receive regular billing updates?",
    answer:
      "Yes. We provide periodic billing statements and are transparent about costs throughout a matter. Significant developments that may affect the fee estimate are communicated before they are incurred where possible.",
    topic: "Process & Timelines",
  },
];
