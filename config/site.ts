import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BarChart3,
  Building2,
  CircleDot,
  Globe2,
  Handshake,
  HeartPulse,
  Landmark,
  LineChart,
  ScanSearch,
  ShieldCheck,
  Stethoscope
} from "lucide-react";

export const siteConfig = {
  name: "REVAYAH",
  title: "REVAYAH | Healthtech Market Access and Commercial Partnerships in Africa",
  description:
    "REVAYAH helps international healthtech companies understand, enter, and grow across African healthcare markets, starting with Nigeria.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://revayah-africa.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "chimaobionyeike@gmail.com",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://www.linkedin.com/company/revayah/",
  locale: "en_US",
  ogImage: "/og"
} as const;

export const navigation = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" }
] as const;

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Market Understanding",
    description:
      "Local market surveys, problem and demand validation, and competitor and alternative mapping grounded in the realities of Nigerian healthcare.",
    icon: Globe2
  },
  {
    title: "Commercial Viability",
    description:
      "Profitability assessment, viable business models, pricing and affordability, entry costs, revenue scenarios, break-even, and cash-flow projections.",
    icon: ScanSearch
  },
  {
    title: "Buyers and Decision-Makers",
    description:
      "Purchasing-power identification, hospital decision-making insight, and stakeholder mapping across clinicians, administrators, government, and professional bodies.",
    icon: LineChart
  },
  {
    title: "Regulation and Compliance",
    description:
      "Review of the regulatory environment, relevant agencies and channels, licences, registrations, data protection, and approvals required before launch.",
    icon: BarChart3
  },
  {
    title: "Localisation",
    description:
      "Product and workflow fit, Nigerian messaging and positioning, and practical guidance on language, connectivity, infrastructure, and payments.",
    icon: Handshake
  },
  {
    title: "Operations and Supply Chain",
    description:
      "Supply chain, distribution, import and logistics considerations, plus evaluation of local partnership options.",
    icon: Building2
  },
  {
    title: "Risk and Planning",
    description:
      "Contingency planning and a clear, evidence-based go or no-go recommendation for your market entry.",
    icon: ShieldCheck
  },
  {
    title: "Introductions and Outreach",
    description:
      "Structured outreach in Jos and Plateau State, with introductions and conversations involving buyers and partners who fit your product.",
    icon: HeartPulse
  },
  {
    title: "Strategy and Guidance",
    description:
      "Expansion strategy sessions, step-by-step entry roadmaps, launch milestones, and regular progress updates.",
    icon: Landmark
  },
  {
    title: "Multi-City and African Expansion",
    description:
      "A measured path from what works in Jos to other Nigerian cities and, over time, to wider African markets.",
    icon: LineChart
  }
];

export const industries = [
  {
    title: "Healthtech",
    description:
      "Commercial partnership routes for digital health, virtual care, patient engagement, remote monitoring, analytics, and care coordination platforms.",
    icon: CircleDot
  },
  {
    title: "Healthcare Technology",
    description:
      "Relationship and opportunity development for health software, workflow, infrastructure, and AI-enabled healthcare companies.",
    icon: HeartPulse
  },
  {
    title: "Diagnostics Technology",
    description:
      "Market access support for laboratory platforms, imaging technology, point-of-care networks, and specialist diagnostic systems.",
    icon: Activity
  },
  {
    title: "Medical Devices",
    description:
      "Commercial pathways for connected device and medtech companies seeking credible clinical and institutional relationships.",
    icon: Stethoscope
  },
  {
    title: "Pharmaceutical Technology",
    description:
      "Partnership development for medication access, adherence, data, specialty care, and pharmaceutical enablement platforms.",
    icon: ShieldCheck
  },
  {
    title: "Healthcare Investors",
    description:
      "Market perspective and partnership pathways for investors backing healthtech, digital care, and healthcare delivery models.",
    icon: Landmark
  }
] as const;

export const insightCategories = [
  "Healthcare",
  "Diagnostics",
  "Medical Devices",
  "Healthcare Investment",
  "Healthcare Market Access",
  "Digital Health",
  "Healthcare Policy",
  "Africa"
] as const;

export const processSteps = [
  "Strategy Session",
  "Launch Blueprint",
  "Buyer Intelligence",
  "Commercial Outreach",
  "Qualified Interest",
  "Market Intelligence",
  "Long-Term Representation"
] as const;
