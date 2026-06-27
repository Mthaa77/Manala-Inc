import type { PracticeAreaSlug } from "./practiceAreas";

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  status: string;
  bio: string;
  practiceFocus: string[];
  /**
   * Practice area slugs (matching `PracticeAreaSlug` in practiceAreas.ts) that
   * this team member is associated with. Used for filtering on the /team page.
   * Empty array when practice focus is pending confirmation.
   */
  practiceAreas: PracticeAreaSlug[];
  qualifications: string[]; // placeholder — to be confirmed by firm
  languages: string[];
  email?: string;
  /**
   * Portrait image paths (1600w desktop + 800w mobile). Sourced from the
   * official attorney studio portraits in /public/images/hero-carousel/.
   * When undefined, the UI falls back to a monogram placeholder.
   */
  image?: string;
  imageMobile?: string;
  imageAlt?: string;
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
    image: "/images/hero-carousel/attorney-4-1600.jpg",
    imageMobile: "/images/hero-carousel/attorney-4-800.jpg",
    imageAlt: "Thato Raymond Manala — Director and Chief Executive Officer, Manala & Co Incorporated",
    practiceFocus: ["Civil Litigation", "Public Law", "Forensic Investigations", "Commercial Disputes"],
    practiceAreas: [
      "civil-litigation-adr",
      "administrative-constitutional-law",
      "forensic-investigations",
    ],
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
    image: "/images/hero-carousel/kgora-ledwaba-1600.jpg",
    imageMobile: "/images/hero-carousel/kgora-ledwaba-800.jpg",
    imageAlt: "Kgora Ledwaba — Candidate Attorney, Manala & Co Incorporated",
    practiceFocus: ["Employment Law", "Civil Litigation", "Legal Research"],
    practiceAreas: ["employment-law", "civil-litigation-adr"],
    qualifications: ["Pending firm confirmation"],
    languages: ["Pending confirmation"],
    pendingFields: [
      "Academic qualifications",
      "Date of admission candidacy",
      "Practice focus confirmation",
    ],
  },
  {
    slug: "zamokuhle-mtshali",
    name: "Zamokuhle Mtshali",
    role: "Legal Assistant",
    status: "Legal Assistant",
    bio: "Zamokuhle Mtshali is a legal assistant at Manala & Co Incorporated, providing support across the firm's practice areas and contributing to the delivery of high-quality legal services. Full biography and qualifications to be confirmed.",
    image: "/images/hero-carousel/zamokuhle-mtshali-1600.jpg",
    imageMobile: "/images/hero-carousel/zamokuhle-mtshali-800.jpg",
    imageAlt: "Zamokuhle Mtshali — Legal Assistant, Manala & Co Incorporated",
    practiceFocus: ["Legal Research", "Legal Support", "Administrative Support"],
    practiceAreas: [],
    qualifications: ["Pending firm confirmation"],
    languages: ["Pending confirmation"],
    pendingFields: [
      "Academic qualifications",
      "Professional certifications",
      "Practice focus confirmation",
    ],
  },
  {
    slug: "simbongile-obuekwe",
    name: "Simbongile Obuekwe",
    role: "Legal Assistant",
    status: "Legal Assistant",
    bio: "Simbongile Obuekwe is a legal assistant at Manala & Co Incorporated, providing essential support across the firm's practice areas. She contributes to the efficient delivery of legal services and assists with administrative and research functions. Full qualifications and experience to be confirmed.",
    image: "/images/hero-carousel/simbongile-obuekwe-1600.jpg",
    imageMobile: "/images/hero-carousel/simbongile-obuekwe-800.jpg",
    imageAlt: "Simbongile Obuekwe — Legal Assistant, Manala & Co Incorporated",
    practiceFocus: ["Legal Research", "Legal Support", "Administrative Support"],
    practiceAreas: [],
    qualifications: ["Pending firm confirmation"],
    languages: ["Pending confirmation"],
    pendingFields: [
      "Academic qualifications",
      "Professional certifications",
      "Length of service",
    ],
  },
  {
    slug: "pfananani-munzhedzi",
    name: "Pfananani Munzhedzi",
    role: "Legal Professional",
    status: "Role to be confirmed",
    bio: "Pfananani Munzhedzi is part of the Manala & Co Incorporated team. Role, practice focus and biography to be confirmed by the firm.",
    image: "/images/hero-carousel/attorney-3-1600.jpg",
    imageMobile: "/images/hero-carousel/attorney-3-800.jpg",
    imageAlt: "Pfananani Munzhedzi — Legal Professional, Manala & Co Incorporated",
    practiceFocus: ["Pending confirmation"],
    practiceAreas: [],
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
