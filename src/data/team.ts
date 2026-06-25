export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  status: string;
  bio: string;
  practiceFocus: string[];
  qualifications: string[]; // placeholder — to be confirmed by firm
  languages: string[];
  email?: string;
  // Fields marked pending — do not publish unverified credentials
  pendingFields: string[];
}

export const teamMembers: TeamMember[] = [
  {
    slug: "thato-raymond-manala",
    name: "Thato Raymond Manala",
    role: "Chief Executive Officer",
    status: "Director",
    bio: "Thato Raymond Manala leads Manala & Co Incorporated with a focus on integrated legal and financial counsel. He has appeared as attorney of record in publicly reported Special Tribunal and High Court matters, and leads the firm's positioning as a multidisciplinary, transformation-driven practice.",
    practiceFocus: ["Civil Litigation", "Public Law", "Forensic Investigations", "Commercial Disputes"],
    qualifications: ["Pending firm confirmation"],
    languages: ["English", "Pending confirmation"],
    email: "thato@manala-inc.co.za",
    pendingFields: [
      "Legal Practice Council admission status",
      "Academic qualifications",
      "Courts of appearance",
      "Professional memberships",
    ],
  },
  {
    slug: "kgora-ledwaba",
    name: "Kgora Ledwaba",
    role: "Candidate Attorney",
    status: "Candidate Attorney",
    bio: "Kgora Ledwaba is a candidate attorney at Manala & Co Incorporated, supporting the firm's practice across its core areas. Full biography and academic background to be confirmed.",
    practiceFocus: ["Employment Law", "Civil Litigation", "Legal Research"],
    qualifications: ["Pending firm confirmation"],
    languages: ["Pending confirmation"],
    pendingFields: [
      "Academic qualifications",
      "Date of admission candidacy",
      "Practice focus confirmation",
    ],
  },
  {
    slug: "pfananani-munzhedzi",
    name: "Pfananani Munzhedzi",
    role: "Legal Professional",
    status: "Role to be confirmed",
    bio: "Pfananani Munzhedzi is part of the Manala & Co Incorporated team. Role, practice focus and biography to be confirmed by the firm.",
    practiceFocus: ["Pending confirmation"],
    qualifications: ["Pending firm confirmation"],
    languages: ["Pending confirmation"],
    pendingFields: [
      "Confirmed role and title",
      "Academic qualifications",
      "Legal Practice Council status",
      "Practice focus",
    ],
  },
];

export function getTeamMember(slug: string): TeamMember | undefined {
  return teamMembers.find((m) => m.slug === slug);
}
