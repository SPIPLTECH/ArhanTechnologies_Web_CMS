export type Capability = { title: string; text: string };

export type Offering = {
  slug: string;
  title: string;
  kicker: string;
  tagline: string;
  summary: string;
  body: string[];
  capabilities: Capability[];
  benefits: string[];
  industries: string[];
  image: string;
  gallery: string[];
  video: string;
  /** Short process films shown on the detail page, each matched to its caption. */
  clips?: { video: string; title: string; text: string }[];
};

export type Value = { no: string; title: string; tagline: string; text: string };

export type Milestone = { year: string; title: string; text: string };

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  category: "Corporate" | "Technology" | "Partnership" | "Sustainability" | "Careers";
  excerpt: string;
  body: string[];
  image: string;
};

export type Position = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Contract" | "Internship";
  experience: string;
  summary: string;
  responsibilities: string[];
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string; text?: string }[] };

export const INQUIRY_TYPES = [
  "contact",
  "partner",
  "entrepreneur",
  "jba",
  "associate",
  "application",
  "newsletter",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export type InquiryInput = {
  type: InquiryType;
  name?: string;
  email: string;
  phone?: string;
  company?: string;
  country?: string;
  interest?: string;
  message?: string;
  positionId?: string;
  website?: string; // honeypot
};

export type Inquiry = Omit<InquiryInput, "website"> & {
  id: string;
  reference: string;
  createdAt: string;
  source: string;
};
