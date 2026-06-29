export interface NotableMatter {
  id: string;
  title: string;
  parties: string;
  description: string;
  value: string;
  valueAmount?: number;
  category: 'government' | 'corporate' | 'commercial' | 'regulatory';
  outcome: 'settled' | 'pending' | 'successful' | 'appellate';
  highlights: string[];
  year?: number;
}

export const notableMatters: NotableMatter[] = [
  {
    id: 'gauteng-egov-sita',
    title: 'Gauteng Department of E-Gov // State Information Technology Agency Soc',
    parties: 'Manala & Co v. State Information Technology Agency (SITA)',
    description: 'Assisted the Department of E-Gov in a high-stakes procurement dispute with SITA involving the procurement and delivery of digital software infrastructure. This matter required complex technical analysis combined with procurement law expertise across multiple government departments.',
    value: 'R4 Billion',
    valueAmount: 4000000000,
    category: 'government',
    outcome: 'settled',
    highlights: [
      'Digital software procurement valued at R4 billion',
      'Multi-departmental coordination',
      'Matter settled amicably',
      'Complex technical and legal analysis',
    ],
    year: 2023,
  },
  {
    id: 'erf-7199-pietersburg',
    title: 'Erf 7199 Pietersburg (pty) ltd & 5 others // Public Investment Corporation (PIC) & Government Employee Pensions Fund (GEPF)',
    parties: 'Erf 7199 Pietersburg (Pty) Ltd & 5 Others v. PIC & GEPF',
    description: 'Represented Erf 7199 Pietersburg and five other entities in a declaratory relief application against the Public Investment Corporation and the Government Employee Pensions Fund. The matter involved the release of substantial funds held in the transferring attorney\'s trust account, requiring specialized knowledge of trust law and pension fund regulations.',
    value: 'R200 Million',
    valueAmount: 200000000,
    category: 'corporate',
    outcome: 'successful',
    highlights: [
      'Declaratory relief from high court',
      'R200 million in disputed funds',
      'Trust account and pension law expertise',
      'Successful resolution for clients',
    ],
    year: 2022,
  },
  {
    id: 'siu-correctional-services',
    title: 'Special Investigating Unit & The Department of Correctional Services // Masetlaoka Scott Wilson Consulting Engineers and Project Managers',
    parties: 'SIU & DCS v. MSW Consulting Engineers',
    description: 'Assisted MSW Consulting Engineers in a review application brought by the Special Investigating Unit and the Department of Correctional Services. The SIU sought to review and set aside the appointment of MSW Consulting Engineers to rehabilitate and conduct conditional assessments on the national correctional facilities portfolio, involving extensive infrastructure evaluation.',
    value: 'R2.4 Billion',
    valueAmount: 2400000000,
    category: 'regulatory',
    outcome: 'successful',
    highlights: [
      '221 correctional facilities valued at R2.4 billion',
      'SIU and DCS review application',
      'Infrastructure and rehabilitation expertise',
      'Successful defense of appointment',
    ],
    year: 2023,
  },
  {
    id: 'msw-lepelle-northern-water',
    title: 'Masetlaoka Scott Wilson Consulting Engineers and Project Managers (MSW Consulting Engineers) // Lepelle Northern Water Soc',
    parties: 'MSW Consulting Engineers v. Lepelle Northern Water',
    description: 'Represented MSW Consulting Engineers in a contractual dispute against Lepelle Northern Water involving the non-payment of invoices for design work completed on a critical water infrastructure project. The matter involved the review of complex engineering contracts and performance documentation across a significant geographic area.',
    value: 'R19.026 Million',
    valueAmount: 19026216.60,
    category: 'commercial',
    outcome: 'pending',
    highlights: [
      'Water pipeline project spanning 114 kilometers',
      'Design work invoice dispute',
      'R19.026 million in outstanding payments',
      'Critical infrastructure matter',
    ],
    year: 2024,
  },
  {
    id: 'siu-nhls-hamilton-ndlovu',
    title: 'Special Investigating Unit & National Health Laboratory Services // Hamilton Ndlovu Holdings (Pty) Ltd',
    parties: 'SIU & NHLS v. Hamilton Ndlovu Holdings (Pty) Ltd',
    description: 'Assisted Mr Hamilton Ndlovu and associated companies in a review application brought by the SIU and the National Health Laboratory Services. The matter concerns allegations of irregular procurement of PPE goods during a critical period. Currently on appeal before the full bench of the high court, representing a significant test case for irregular procurement in the healthcare sector.',
    value: 'R172 Million',
    valueAmount: 172000000,
    category: 'regulatory',
    outcome: 'appellate',
    highlights: [
      'PPE procurement valued at R172 million',
      'SIU and NHLS review application',
      'Currently on appeal at full bench',
      'Critical healthcare sector precedent',
      'Complex procurement regulations',
    ],
    year: 2023,
  },
];
