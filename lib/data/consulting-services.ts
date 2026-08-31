// lib/data/consulting-services.ts
// Business consulting service catalogue (Batch 04). Static for now;
// becomes DB-backed alongside the CRM/Consulting module in later builds.

import {
  Target,
  Settings,
  LineChart,
  TrendingUp,
  Search,
  Cpu,
  ClipboardList,
  Users,
  LucideIcon,
} from "lucide-react";

export interface ConsultingService {
  slug: string;
  icon: LucideIcon;
  title: string;
  shortDescription: string;
  heroImage: string;
  intro: string;
  features: string[];
  benefits: { title: string; description: string }[];
  whoWeHelp: string[];
}

export const CONSULTING_SERVICES: ConsultingService[] = [
  {
    slug: "business-strategy",
    icon: Target,
    title: "Business Strategy",
    shortDescription: "Develop winning strategies that drive growth and competitive advantage.",
    heroImage: "/areas/businessdeals.jpeg",
    intro:
      "We help you define a clear direction, build effective strategies, and create a roadmap for sustainable growth and long-term success.",
    features: [
      "Strategic planning & business model innovation",
      "Market entry & expansion strategies",
      "Competitive analysis & positioning",
      "Performance improvement strategies",
      "Implementation roadmap & execution support",
    ],
    benefits: [
      { title: "Clear Direction", description: "Define your strategic goals." },
      { title: "Stronger Position", description: "Gain competitive advantage." },
      { title: "Sustainable Growth", description: "Build strategies that drive long-term results." },
      { title: "Expert Guidance", description: "Work with experienced consultants." },
    ],
    whoWeHelp: ["Startups", "SMEs", "Corporates", "Non-Profits"],
  },
  {
    slug: "operations-excellence",
    icon: Settings,
    title: "Operations Excellence",
    shortDescription: "Optimize processes, reduce costs and improve efficiency.",
    heroImage: "/areas/deals.jpeg",
    intro:
      "We streamline your operations to cut costs, remove bottlenecks and build processes that scale with your business.",
    features: [
      "Process mapping & optimization",
      "Cost reduction analysis",
      "Supply chain & operations review",
      "Quality management systems",
      "Change management support",
    ],
    benefits: [
      { title: "Lower Costs", description: "Reduce operational overhead." },
      { title: "Faster Turnaround", description: "Eliminate process bottlenecks." },
      { title: "Consistent Quality", description: "Standardize how work gets done." },
      { title: "Expert Guidance", description: "Work with experienced consultants." },
    ],
    whoWeHelp: ["SMEs", "Corporates", "Manufacturers"],
  },
  {
    slug: "financial-advisory",
    icon: LineChart,
    title: "Financial Advisory",
    shortDescription: "Make smarter financial decisions and improve profitability.",
    heroImage: "/areas/businessdeals.jpeg",
    intro:
      "We provide clear-eyed financial analysis and advisory to help you improve margins, manage cash flow and plan for growth.",
    features: [
      "Financial planning & analysis",
      "Cash flow management",
      "Investment & fundraising readiness",
      "Cost & margin optimization",
      "Financial reporting improvement",
    ],
    benefits: [
      { title: "Better Margins", description: "Identify where profit is leaking." },
      { title: "Cash Flow Clarity", description: "Plan ahead with confidence." },
      { title: "Investor-Ready", description: "Present numbers that build trust." },
      { title: "Expert Guidance", description: "Work with experienced consultants." },
    ],
    whoWeHelp: ["Startups", "SMEs", "Corporates"],
  },
  {
    slug: "growth-advisory",
    icon: TrendingUp,
    title: "Growth Advisory",
    shortDescription: "Unlock new opportunities and accelerate sustainable growth.",
    heroImage: "/areas/deals.jpeg",
    intro:
      "We help you identify and prioritize the highest-impact opportunities for growth, then build the plan to capture them.",
    features: [
      "Growth opportunity mapping",
      "New market & channel strategy",
      "Customer acquisition strategy",
      "Partnership & expansion planning",
      "Growth metrics & tracking",
    ],
    benefits: [
      { title: "New Opportunities", description: "Uncover untapped growth levers." },
      { title: "Faster Execution", description: "Move on the highest-impact ideas first." },
      { title: "Sustainable Growth", description: "Build strategies that drive long-term results." },
      { title: "Expert Guidance", description: "Work with experienced consultants." },
    ],
    whoWeHelp: ["Startups", "SMEs", "Corporates"],
  },
  {
    slug: "market-research",
    icon: Search,
    title: "Market Research",
    shortDescription: "Get actionable insights to understand your markets, customers and trends.",
    heroImage: "/areas/businessdeals.jpeg",
    intro:
      "We conduct rigorous market research to help you understand your customers, competitors and the trends shaping your industry.",
    features: [
      "Customer & market surveys",
      "Competitive landscape analysis",
      "Industry trend reports",
      "Product-market fit validation",
      "Data-driven recommendations",
    ],
    benefits: [
      { title: "Real Insight", description: "Decisions backed by real data." },
      { title: "Competitive Clarity", description: "Know exactly where you stand." },
      { title: "Reduced Risk", description: "Validate before you invest." },
      { title: "Expert Guidance", description: "Work with experienced consultants." },
    ],
    whoWeHelp: ["Startups", "SMEs", "Corporates"],
  },
  {
    slug: "digital-transformation",
    icon: Cpu,
    title: "Digital Transformation",
    shortDescription: "Leverage technology to transform your business.",
    heroImage: "/areas/deals.jpeg",
    intro:
      "We help you modernize processes and systems with the right technology, without disrupting the business that depends on them.",
    features: [
      "Digital readiness assessment",
      "Technology & systems strategy",
      "Process automation",
      "Change management & training",
      "Vendor & tool selection support",
    ],
    benefits: [
      { title: "Modern Systems", description: "Replace manual work with automation." },
      { title: "Better Data", description: "Make decisions on real-time information." },
      { title: "Smoother Adoption", description: "Change managed with your team in mind." },
      { title: "Expert Guidance", description: "Work with experienced consultants." },
    ],
    whoWeHelp: ["SMEs", "Corporates"],
  },
  {
    slug: "project-management",
    icon: ClipboardList,
    title: "Project Management",
    shortDescription: "Ensure successful project delivery, on time and on budget.",
    heroImage: "/areas/businessdeals.jpeg",
    intro:
      "We provide hands-on project management to keep your most important initiatives on track, on budget and on time.",
    features: [
      "Project planning & scoping",
      "Milestone & risk tracking",
      "Vendor & stakeholder coordination",
      "Budget & timeline management",
      "Delivery & handover support",
    ],
    benefits: [
      { title: "On-Time Delivery", description: "Milestones tracked and met." },
      { title: "Budget Discipline", description: "Spending kept under control." },
      { title: "Fewer Surprises", description: "Risks identified early." },
      { title: "Expert Guidance", description: "Work with experienced consultants." },
    ],
    whoWeHelp: ["SMEs", "Corporates", "Non-Profits"],
  },
  {
    slug: "hr-people-advisory",
    icon: Users,
    title: "HR & People Advisory",
    shortDescription: "Build high-performing teams and organizational culture.",
    heroImage: "/areas/deals.jpeg",
    intro:
      "We help you build the structures, policies and culture that let your people do their best work.",
    features: [
      "Organizational structure design",
      "HR policy & compliance review",
      "Talent acquisition strategy",
      "Performance management systems",
      "Culture & engagement advisory",
    ],
    benefits: [
      { title: "Stronger Teams", description: "Structures that support performance." },
      { title: "Better Retention", description: "Culture people want to stay for." },
      { title: "Compliant Policies", description: "HR practices built on solid ground." },
      { title: "Expert Guidance", description: "Work with experienced consultants." },
    ],
    whoWeHelp: ["Startups", "SMEs", "Corporates"],
  },
];

export function getConsultingService(slug: string): ConsultingService | undefined {
  return CONSULTING_SERVICES.find((s) => s.slug === slug);
}
