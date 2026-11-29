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
  Network,
  ScanSearch,
  ShieldCheck,
  Stethoscope,
  Users
} from "lucide-react";

export const siteConfig = {
  name: "REVAYAH",
  title: "REVAYAH | Digital Health Market Access and Commercial Partnerships in Africa",
  description:
    "REVAYAH helps international digital health companies understand, enter, and grow across African healthcare markets, starting with Nigeria.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://revayah-africa.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "chimaobionyeike@gmail.com",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://www.linkedin.com/company/revayah/",
  locale: "en_US",
  ogImage: "/og"
} as const;

export const navigation = [
  { label: "About", href: "/about" },
  { label: "Why", href: "/#problems" },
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

export const problems = [
  { title: "Poor access to quality care", description: "Many people cannot easily reach doctors, specialists, diagnostics, or facilities. Distance, too few specialists, and weak distribution all play a part.", digitalHealthHelps: "telemedicine, remote diagnostics, point-of-care devices, last-mile delivery." },
  { title: "Weak healthcare infrastructure", description: "Many facilities lack enough technology, equipment, systems, and operational capacity to deliver good care.", digitalHealthHelps: "AI diagnostics, medical imaging, medical devices, hospital management software." },
  { title: "Not enough skilled health workers", description: "There are too few trained clinicians for the number of patients, which limits how many people each facility can serve well.", digitalHealthHelps: "clinical decision support, remote specialist support, telemedicine, workforce technology." },
  { title: "Fragmented health data and records", description: "Patient information is often on paper or locked in disconnected systems, so continuity of care and planning suffer.", digitalHealthHelps: "electronic records, interoperability, analytics." },
  { title: "Affordability and health financing", description: "Many people pay out of pocket, and insurance coverage is limited, which keeps care out of reach.", digitalHealthHelps: "digital insurance and payment platforms, flexible payment models." },
  { title: "Unreliable medicine and supply chains", description: "Getting quality medicines, devices, and supplies to facilities reliably is difficult, and counterfeit or poor-quality products are a risk.", digitalHealthHelps: "supply-chain and inventory technology, product verification, e-pharmacy and logistics platforms." },
  { title: "Gaps in diagnosis and early detection", description: "Limited diagnostic capacity means conditions are found late, when they are harder and costlier to treat.", digitalHealthHelps: "affordable and portable diagnostics, AI-assisted screening and imaging." },
  { title: "Maternal, child and community health", description: "Mothers, children, and underserved communities often have the least access to consistent care.", digitalHealthHelps: "remote monitoring, community health tools, mobile health programmes." },
  { title: "Chronic disease and long-term care", description: "Conditions that need ongoing management are hard to follow up when patients live far from care.", digitalHealthHelps: "remote patient monitoring, adherence and follow-up tools." },
  { title: "Mental health access", description: "Mental health services are scarce and stigma is high, so many people go without support.", digitalHealthHelps: "teletherapy and digital mental health platforms." },
  { title: "Health worker migration", description: "Many trained health workers leave to practise abroad, which deepens the workforce gap.", digitalHealthHelps: "tools and systems that make local practice more productive and rewarding." },
  { title: "Health awareness and education", description: "Limited information and awareness mean people seek care late or not at all.", digitalHealthHelps: "digital health education and outreach platforms." },
  { title: "Medical tourism readiness", description: "Africa has to build the quality, trust, and systems that international patients expect before it can become a centre for medical tourism.", digitalHealthHelps: "quality, record, and coordination technology that raises standards." }
] as const;

export const industries = [
  {
    title: "Telemedicine and virtual care",
    description:
      "Consultations, specialist access, and follow-up at a distance.",
    icon: CircleDot
  },
  {
    title: "Remote diagnostics",
    description:
      "Tests and reads done remotely so patients do not have to travel.",
    icon: HeartPulse
  },
  {
    title: "Point-of-care devices and diagnostics",
    description:
      "Portable testing that works with limited infrastructure.",
    icon: Activity
  },
  {
    title: "Remote patient monitoring",
    description:
      "Tracking chronic and high-risk patients from home.",
    icon: Stethoscope
  },
  {
    title: "Last-mile healthcare delivery",
    description:
      "Reaching hard-to-reach people and facilities.",
    icon: ShieldCheck
  },
  {
    title: "AI diagnostics and medical imaging",
    description:
      "Helping facilities with few specialists interpret scans and tests.",
    icon: Landmark
  },
  {
    title: "Clinical decision support",
    description: "Tools that help clinicians decide better and serve more patients.",
    icon: ScanSearch
  },
  {
    title: "Medical devices (software-enabled)",
    description: "Hardware with a software layer that fills equipment gaps.",
    icon: Stethoscope
  },
  {
    title: "Hospital management and workflow software",
    description: "Systems that help facilities run better.",
    icon: Building2
  },
  {
    title: "Electronic health records and health data",
    description: "Records, interoperability, and analytics.",
    icon: BarChart3
  },
  {
    title: "Digital health insurance and payments",
    description: "Platforms that make care more affordable.",
    icon: Landmark
  },
  {
    title: "E-pharmacy and medical supply chain",
    description: "Getting medicines and supplies to facilities reliably.",
    icon: Network
  },
  {
    title: "Maternal, child and community health technology",
    description: "Tools for mothers, children, and communities.",
    icon: HeartPulse
  },
  {
    title: "Digital mental health",
    description: "Teletherapy and mental health platforms.",
    icon: CircleDot
  },
  {
    title: "Health education and awareness platforms",
    description: "Informing and engaging patients.",
    icon: Globe2
  },
  {
    title: "Healthcare workforce and training technology",
    description: "Upskilling and supporting clinicians.",
    icon: Users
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
