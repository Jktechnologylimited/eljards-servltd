// lib/data/crm-demo.ts
// Demo data for the internal CRM & Sales tool (Batch 06). Staff auth and
// a real leads/opportunities database land in later builds — this runs
// against realistic fixed data so the actual screens, filtering and
// pipeline UI can be built and reviewed now.

export const CRM_USER = { name: "James Admin", role: "Admin" };

export const DASHBOARD_STATS = {
  totalLeads: 256,
  totalLeadsChange: "+18%",
  openOpportunities: 78,
  openOpportunitiesChange: "+12%",
  wonOpportunities: 24,
  wonOpportunitiesChange: "+33%",
  revenueThisMonth: 45680000,
  revenueChange: "+27%",
};

export const PIPELINE_STAGES = [
  { key: "new", label: "New", count: 56, value: 20450000 },
  { key: "qualified", label: "Qualified", count: 42, value: 36700000 },
  { key: "proposal", label: "Proposal", count: 28, value: 24600000 },
  { key: "negotiation", label: "Negotiation", count: 16, value: 18300000 },
  { key: "won", label: "Won", count: 24, value: 45680000 },
];

export const LEAD_SOURCE_BREAKDOWN = [
  { key: "website", label: "Website", value: 97, percent: 38, color: "#0e7a3b" },
  { key: "referral", label: "Referral", value: 61, percent: 24, color: "#22c55e" },
  { key: "social", label: "Social Media", value: 41, percent: 16, color: "#86efac" },
  { key: "events", label: "Events", value: 31, percent: 12, color: "#fbbf24" },
  { key: "other", label: "Other", value: 26, percent: 10, color: "#9ca3af" },
];

export const TOP_REPS = [
  { key: "michael", name: "Michael O.", deals: 42, revenue: 32450000 },
  { key: "sarah", name: "Sarah A.", deals: 28, revenue: 26780000 },
  { key: "david", name: "David I.", deals: 19, revenue: 21350000 },
];

export const UPCOMING_TASKS = [
  { key: "t1", text: "Follow up call with Greenfield Ltd", time: "Today · 11:00 AM", owner: "Michael O." },
  { key: "t2", text: "Proposal review — ABC Corp", time: "Tomorrow · 2:00 PM", owner: "Sarah A." },
  { key: "t3", text: "Site visit · Solar Installation", time: "May 30 · 10:00 AM", owner: "David I." },
];

export const RECENT_ACTIVITIES_FEED = [
  { key: "a1", text: "New lead added from Greenfield Ltd", time: "10:30 AM" },
  { key: "a2", text: "Call with John Doe · Proposal discussion", time: "Yesterday" },
  { key: "a3", text: "Quote QT-2026-015 sent for ABC Corp", time: "May 18" },
  { key: "a4", text: "Meeting scheduled with Lagos State University", time: "May 19" },
  { key: "a5", text: "Project PRJ-2026-004 marked as Won", time: "May 18" },
];

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  source: "Website" | "Referral" | "Social Media" | "Events" | "Other";
  status: "New" | "Qualified" | "Contacted" | "Nurturing";
  created: string;
  owner: string;
  score: number;
  companyInfo: { industry: string; size: string; website: string; location: string };
  interest: { service: string; budget: string; timeline: string; requirements: string };
  howHeard: string;
  currentEnergySource: string;
  monthlySpend: string;
}

export const LEADS: Lead[] = [
  {
    id: "L-001",
    name: "Tunde Adeyemi",
    company: "Greenfield Ltd",
    email: "tunde.adeyemi@greenfield.com",
    phone: "+234 802 123 4567",
    source: "Website",
    status: "New",
    created: "May 20, 2026",
    owner: "Michael O.",
    score: 75,
    companyInfo: { industry: "Manufacturing", size: "51 – 200 employees", website: "www.greenfield.com", location: "Lagos, Nigeria" },
    interest: { service: "Solar Installation", budget: "₦10,000,000 – ₦20,000,000", timeline: "Q3 2026", requirements: "Rooftop solar system for factory" },
    howHeard: "Website",
    currentEnergySource: "PHCN",
    monthlySpend: "₦1,200,000",
  },
  {
    id: "L-002",
    name: "Esther John",
    company: "Sunray Energy",
    email: "esther.john@sunrayenergy.com",
    phone: "+234 806 234 5678",
    source: "Referral",
    status: "Qualified",
    created: "May 19, 2026",
    owner: "Sarah A.",
    score: 88,
    companyInfo: { industry: "Renewable Energy", size: "11 – 50 employees", website: "www.sunrayenergy.com", location: "Lagos, Nigeria" },
    interest: { service: "Commercial Solar 30kW", budget: "₦15,000,000 – ₦25,000,000", timeline: "Q2 2026", requirements: "Full commercial installation" },
    howHeard: "Referral — existing customer",
    currentEnergySource: "Generator",
    monthlySpend: "₦2,500,000",
  },
  {
    id: "L-003",
    name: "Bola Ahmed",
    company: "Lagos State University",
    email: "bola.ahmed@lasu.edu.ng",
    phone: "+234 803 345 6789",
    source: "Website",
    status: "New",
    created: "May 19, 2026",
    owner: "David I.",
    score: 62,
    companyInfo: { industry: "Education", size: "201+ employees", website: "www.lasu.edu.ng", location: "Lagos, Nigeria" },
    interest: { service: "Campus Solar System", budget: "₦20,000,000+", timeline: "2027", requirements: "Multi-building campus solar" },
    howHeard: "Website",
    currentEnergySource: "PHCN + Generator",
    monthlySpend: "₦4,000,000",
  },
  {
    id: "L-004",
    name: "Grace Okoro",
    company: "Okoro Industries",
    email: "grace.okoro@okoroindustries.com",
    phone: "+234 804 456 7890",
    source: "Social Media",
    status: "Contacted",
    created: "May 18, 2026",
    owner: "Michael O.",
    score: 54,
    companyInfo: { industry: "Manufacturing", size: "51 – 200 employees", website: "www.okoroindustries.com", location: "Ibadan, Nigeria" },
    interest: { service: "Solar Assessment", budget: "Not specified", timeline: "Not specified", requirements: "Exploring options" },
    howHeard: "Instagram ad",
    currentEnergySource: "Generator",
    monthlySpend: "₦900,000",
  },
  {
    id: "L-005",
    name: "Mark Brown",
    company: "Brown Holdings",
    email: "mark.brown@brownholdings.com",
    phone: "+234 805 567 8901",
    source: "Events",
    status: "Qualified",
    created: "May 18, 2026",
    owner: "Sarah A.",
    score: 71,
    companyInfo: { industry: "Real Estate", size: "51 – 200 employees", website: "www.brownholdings.com", location: "Lagos, Nigeria" },
    interest: { service: "Solar Installation", budget: "₦8,000,000 – ₦12,000,000", timeline: "Q3 2026", requirements: "Estate solar systems" },
    howHeard: "Lagos Energy Expo 2026",
    currentEnergySource: "PHCN",
    monthlySpend: "₦1,100,000",
  },
  {
    id: "L-006",
    name: "Ibrahim Musa",
    company: "Musa Enterprises",
    email: "ibrahim.musa@musaenterprises.com",
    phone: "+234 807 678 9012",
    source: "Referral",
    status: "New",
    created: "May 18, 2026",
    owner: "David I.",
    score: 48,
    companyInfo: { industry: "Retail", size: "11 – 50 employees", website: "www.musaenterprises.com", location: "Kano, Nigeria" },
    interest: { service: "Backup Power System", budget: "₦3,000,000 – ₦6,000,000", timeline: "Q2 2026", requirements: "Store backup power" },
    howHeard: "Referral",
    currentEnergySource: "Generator",
    monthlySpend: "₦700,000",
  },
  {
    id: "L-007",
    name: "Chinedu Nwosu",
    company: "Nwosu Farms",
    email: "chinedu.nwosu@nwosufarms.com",
    phone: "+234 808 789 0123",
    source: "Events",
    status: "Nurturing",
    created: "May 17, 2026",
    owner: "Michael O.",
    score: 39,
    companyInfo: { industry: "Agriculture", size: "11 – 50 employees", website: "www.nwosufarms.com", location: "Enugu, Nigeria" },
    interest: { service: "Off-Grid Solar", budget: "₦5,000,000 – ₦8,000,000", timeline: "2027", requirements: "Remote farm power" },
    howHeard: "Agric Expo 2026",
    currentEnergySource: "None",
    monthlySpend: "N/A",
  },
  {
    id: "L-008",
    name: "Aisha Bello",
    company: "Bello Ventures",
    email: "aisha.bello@belloventures.com",
    phone: "+234 809 890 1234",
    source: "Social Media",
    status: "Contacted",
    created: "May 17, 2026",
    owner: "Sarah A.",
    score: 66,
    companyInfo: { industry: "Hospitality", size: "51 – 200 employees", website: "www.belloventures.com", location: "Abuja, Nigeria" },
    interest: { service: "Hybrid Solar System", budget: "₦12,000,000 – ₦18,000,000", timeline: "Q3 2026", requirements: "Hotel backup and solar" },
    howHeard: "Facebook ad",
    currentEnergySource: "PHCN + Generator",
    monthlySpend: "₦1,800,000",
  },
];

export interface Contact {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  owner: string;
}

export const CONTACTS: Contact[] = [
  { id: "C-001", name: "John Doe", company: "ABC Corporation", email: "john.doe@abc.com", phone: "+234 801 234 5678", owner: "Michael O." },
  { id: "C-002", name: "Mary Johnson", company: "Sunray Energy", email: "mary.johnson@sunray.com", phone: "+234 806 234 5678", owner: "Sarah A." },
  { id: "C-003", name: "Kunle Adebayo", company: "Greenfield Ltd", email: "kunle@greenfield.com", phone: "+234 802 123 4567", owner: "Michael O." },
  { id: "C-004", name: "Patricia Umeh", company: "Okoro Industries", email: "patricia@okoro.com", phone: "+234 803 345 6789", owner: "David I." },
  { id: "C-005", name: "Daniel Brown", company: "Brown Holdings", email: "daniel@brownholdings.com", phone: "+234 809 456 7890", owner: "Sarah A." },
];

export interface Company {
  id: string;
  name: string;
  industry: string;
  size: string;
  phone: string;
  owner: string;
}

export const COMPANIES: Company[] = [
  { id: "CO-001", name: "ABC Corporation", industry: "Construction", size: "201 – 500", phone: "+234 801 234 5678", owner: "Michael O." },
  { id: "CO-002", name: "Sunray Energy", industry: "Renewable Energy", size: "11 – 50", phone: "+234 806 234 5678", owner: "Sarah A." },
  { id: "CO-003", name: "Greenfield Ltd", industry: "Manufacturing", size: "51 – 200", phone: "+234 802 123 4567", owner: "Michael O." },
  { id: "CO-004", name: "Okoro Industries", industry: "Manufacturing", size: "51 – 200", phone: "+234 803 345 6789", owner: "David I." },
  { id: "CO-005", name: "Brown Holdings", industry: "Real Estate", size: "51 – 200", phone: "+234 809 456 7890", owner: "Sarah A." },
];

export interface Opportunity {
  id: string;
  title: string;
  company: string;
  value: number;
  stage: "New" | "Qualified" | "Proposal" | "Negotiation" | "Won";
  owner: string;
  closeDate: string;
}

export const OPPORTUNITIES: Opportunity[] = [
  { id: "OP-001", title: "Solar System — Greenfield Ltd", company: "Greenfield Ltd", value: 12300000, stage: "New", owner: "Michael O.", closeDate: "Jun 2026" },
  { id: "OP-002", title: "Factory Solar System", company: "Okoro Industries", value: 14250000, stage: "New", owner: "David I.", closeDate: "Jun 2026" },
  { id: "OP-003", title: "Commercial Solar 500kW", company: "Brown Holdings", value: 18800000, stage: "New", owner: "Sarah A.", closeDate: "Jul 2026" },
  { id: "OP-004", title: "Solar System — Sunray Energy", company: "Sunray Energy", value: 15810000, stage: "Qualified", owner: "Sarah A.", closeDate: "Jun 2026" },
  { id: "OP-005", title: "Hybrid System — Musa Enterprises", company: "Musa Enterprises", value: 12800000, stage: "Qualified", owner: "David I.", closeDate: "Jun 2026" },
  { id: "OP-006", title: "Consulting Project — ABC Corp", company: "ABC Corporation", value: 6750000, stage: "Proposal", owner: "Michael O.", closeDate: "May 2026" },
  { id: "OP-007", title: "Solar Training Program", company: "Sunray Energy", value: 3800000, stage: "Proposal", owner: "Sarah A.", closeDate: "Jun 2026" },
  { id: "OP-008", title: "Maintenance Contract", company: "Daniel Brown", value: 2300000, stage: "Negotiation", owner: "Daniel Brown", closeDate: "May 2026" },
  { id: "OP-009", title: "School Solar Project", company: "Lagos State University", value: 18500000, stage: "Won", owner: "David I.", closeDate: "Jun 10, 2026" },
  { id: "OP-010", title: "Warehouse Solar System", company: "Greenfield Ltd", value: 11350000, stage: "Won", owner: "Michael O.", closeDate: "May 13, 2026" },
  { id: "OP-011", title: "Solar Installation", company: "Femi Residence", value: 10820000, stage: "Won", owner: "David I.", closeDate: "May 10, 2026" },
];

export interface Activity {
  id: string;
  title: string;
  type: "Call" | "Meeting" | "Task" | "Email";
  date: string;
  time: string;
  owner: string;
}

export const ACTIVITIES: Activity[] = [
  { id: "AC-001", title: "Follow up call with Greenfield Ltd", type: "Call", date: "May 31, 2026", time: "11:00 AM – 11:30 AM", owner: "Michael O." },
  { id: "AC-002", title: "Proposal presentation — ABC Corp", type: "Meeting", date: "May 31, 2026", time: "2:00 PM – 3:00 PM", owner: "John Doe" },
  { id: "AC-003", title: "Site visit — Solar Installation", type: "Task", date: "May 31, 2026", time: "10:00 AM – 12:00 PM", owner: "Sunray Energy" },
  { id: "AC-004", title: "Quote review and approval", type: "Task", date: "May 31, 2026", time: "3:30 PM – 4:00 PM", owner: "Okoro Industries" },
  { id: "AC-005", title: "Weekly sales team meeting", type: "Meeting", date: "May 31, 2026", time: "4:30 PM – 5:30 PM", owner: "Team" },
];

export const SALES_PERFORMANCE = {
  totalRevenue: 153830000,
  totalRevenueChange: "+37%",
  opportunitiesWon: 24,
  opportunitiesWonChange: "+33%",
  avgDealSize: 6409583,
  avgDealSizeChange: "+12%",
  winRate: 28.9,
  winRateChange: "+5%",
};

export const REVENUE_OVER_TIME = [
  { key: "may1", label: "May 1", value: 20 },
  { key: "may7", label: "May 7", value: 32 },
  { key: "may14", label: "May 14", value: 28 },
  { key: "may21", label: "May 21", value: 45 },
  { key: "may28", label: "May 28", value: 60 },
];

export const REVENUE_BY_SOURCE = [
  { key: "website", label: "Website", percent: 38, color: "#0e7a3b" },
  { key: "referral", label: "Referral", percent: 24, color: "#22c55e" },
  { key: "social", label: "Social Media", percent: 16, color: "#86efac" },
  { key: "events", label: "Events", percent: 12, color: "#fbbf24" },
  { key: "other", label: "Other", percent: 10, color: "#9ca3af" },
];

export interface LeadSource {
  key: string;
  name: string;
  leads: number;
  converted: number;
  conversionRate: number;
}

export const LEAD_SOURCES: LeadSource[] = [
  { key: "website", name: "Website", leads: 97, converted: 24, conversionRate: 24.7 },
  { key: "referral", name: "Referral", leads: 61, converted: 18, conversionRate: 29.5 },
  { key: "social", name: "Social Media", leads: 41, converted: 8, conversionRate: 19.5 },
  { key: "events", name: "Events", leads: 31, converted: 6, conversionRate: 19.4 },
  { key: "other", name: "Other", leads: 26, converted: 4, conversionRate: 15.4 },
];

export function getLead(id: string): Lead | undefined {
  return LEADS.find((l) => l.id === id);
}
