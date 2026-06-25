export interface FaqItem {
  question: string;
  answer: string;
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
  },
  {
    question: "Do you offer a free initial consultation?",
    answer:
      "Our initial consultation process and any associated fees depend on the nature and complexity of the matter. We are transparent about fee arrangements from the outset and will confirm any consultation fee before the meeting.",
  },
  {
    question: "Is the information I send through the website confidential?",
    answer:
      "Please do not send confidential documents, privileged material, or sensitive case facts through this website. Until a conflict check and formal mandate are completed, information you submit is not treated as privileged. We will arrange a secure channel for sensitive information once a mandate is confirmed.",
  },
  {
    question: "What areas of law does the firm practice?",
    answer:
      "We practice across employment law, competition law, civil litigation and ADR, administrative and constitutional law, and independent forensic investigations. Our multidisciplinary approach also integrates financial and accounting perspective where relevant.",
  },
  {
    question: "Where is the firm located?",
    answer:
      "We are based at Park Lane West, 180 Amarand Avenue, Menlyn Maine, Waterkloof, Pretoria. Our office hours are Monday to Friday 08:00–17:00, and Saturdays by appointment.",
  },
  {
    question: "Can you guarantee the outcome of my matter?",
    answer:
      "No. No attorney can ethically guarantee a particular outcome in a legal matter. We provide honest, evidence-based assessments of prospects and pursue matters strategically, but legal outcomes depend on facts, law, and the decisions of courts, tribunals and opposing parties.",
  },
];

export const feesFaqs: FaqItem[] = [
  {
    question: "How are your fees structured?",
    answer:
      "Our fee arrangements depend on the nature, complexity and urgency of the matter. We offer scope-based, fixed-fee, hourly, and matter-based billing depending on what is most appropriate. All fee arrangements are confirmed in a written mandate before work begins.",
  },
  {
    question: "Do you offer 'no win, no fee' arrangements?",
    answer:
      "Contingency fee arrangements may be available only in matters where permitted by South African law (principally under the Contingency Fees Act) and are always subject to a written agreement. We do not offer blanket contingency arrangements across all practice areas.",
  },
  {
    question: "What are disbursements?",
    answer:
      "Disbursements are out-of-pocket expenses incurred on your behalf — such as sheriff fees, court filing fees, counsel's fees, and search fees. These are billed separately from professional fees and are explained in the mandate.",
  },
  {
    question: "Will I receive regular billing updates?",
    answer:
      "Yes. We provide periodic billing statements and are transparent about costs throughout a matter. Significant developments that may affect the fee estimate are communicated before they are incurred where possible.",
  },
];
