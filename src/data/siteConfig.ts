export const siteConfig = {
  name: "Manala & Co Incorporated",
  shortName: "Manala & Co",
  legalName: "Manala & Co Incorporated",
  tagline: "Strategic legal support for business, disputes and regulatory complexity.",
  description:
    "A Pretoria-based multidisciplinary law firm providing integrated legal and financial support across employment law, competition law, civil litigation, public law and forensic investigations.",
  url: "https://manala-inc.co.za",
  ogImage: "/og-image.svg",

  // Location
  address: {
    line1: "Park Lane West, 180 Amarand Avenue",
    line2: "Menlyn Maine, Waterkloof",
    city: "Pretoria",
    province: "Gauteng",
    postalCode: "0181",
    country: "South Africa",
    full: "Park Lane West, 180 Amarand Avenue, Menlyn Maine, Waterkloof, Pretoria, South Africa",
  },

  // Contact
  phone: {
    primary: "+27 12 881 6539",
    primaryDisplay: "(012) 881 6539",
    secondary: "+27 73 376 1053",
    secondaryDisplay: "(073) 376 1053",
  },
  email: {
    general: "info@manala-inc.co.za",
    ceo: "thato@manala-inc.co.za",
  },

  // Office hours
  officeHours: [
    { day: "Monday – Friday", hours: "08:00 – 17:00" },
    { day: "Saturday", hours: "By appointment" },
    { day: "Sunday & Public Holidays", hours: "Closed" },
  ],

  // Information Officer (POPIA)
  informationOfficer: {
    name: "To be confirmed",
    email: "info@manala-inc.co.za",
    phone: "+27 12 881 6539",
  },

  // Social — placeholders; do not link until verified active accounts exist
  social: {
    linkedin: "#",
    facebook: "#",
    twitter: "#",
    instagram: "#",
  },

  // Primary navigation
  nav: [
    { label: "About", href: "/about" },
    { label: "Team", href: "/team" },
    { label: "Practice Areas", href: "/practice-areas" },
    { label: "Sectors", href: "/sectors" },
    { label: "Insights", href: "/insights" },
    { label: "Fees & Process", href: "/fees-and-process" },
    { label: "Contact", href: "/contact" },
  ],

  // Legal footer links
  legalLinks: [
    { label: "Privacy Notice", href: "/privacy-notice" },
    { label: "PAIA Manual", href: "/paia-manual" },
    { label: "Terms of Use", href: "/terms-of-use" },
  ],

  // Disclaimer
  disclaimer:
    "Information on this website is for general information only and does not constitute legal advice. No attorney-client relationship arises from use of this website or submission of an enquiry.",
} as const;

export type SiteConfig = typeof siteConfig;
