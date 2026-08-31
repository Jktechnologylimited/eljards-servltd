// lib/data/projects-demo.ts
// Demo data for Quotes, Projects & Field Operations (Batch 07). Extends
// the CRM demo dataset (lib/data/crm-demo.ts) — same staff tool, same
// "runs on fixed data until real backend + staff auth exist" scoping.

export interface QuoteItem {
  name: string;
  description: string;
  qty: number;
  unitPrice: number;
}

export interface Quote {
  id: string;
  customer: string;
  customerEmail: string;
  customerPhone: string;
  customerLocation: string;
  project: string;
  amount: number;
  status: "Draft" | "Sent" | "Viewed" | "Approved" | "Expired";
  created: string;
  validUntil: string;
  salesRep: string;
  paymentTerms: string;
  warranty: string;
  items: QuoteItem[];
  customerNotes: string;
  timeline: { label: string; date: string; by?: string }[];
}

export const QUOTES: Quote[] = [
  {
    id: "QT-2026-051",
    customer: "Greenfield Ltd",
    customerEmail: "tunde.adeyemi@greenfield.com",
    customerPhone: "+234 802 123 4567",
    customerLocation: "Lagos, Nigeria",
    project: "10kVA Hybrid System",
    amount: 4850000,
    status: "Sent",
    created: "May 20, 2026",
    validUntil: "Jun 19, 2026",
    salesRep: "Michael O.",
    paymentTerms: "60% Advance",
    warranty: "2 Years",
    items: [
      { name: "Solar Panel", description: "Jinko 550W Solar Panel", qty: 12, unitPrice: 145000 },
      { name: "Inverter", description: "Growatt 10kVA 3PH Inverter", qty: 1, unitPrice: 1200000 },
      { name: "Lithium Battery", description: "Pylontech 48V 100Ah", qty: 4, unitPrice: 620000 },
    ],
    customerNotes: "Requested weekend installation.",
    timeline: [
      { label: "Quote created", date: "May 20, 2026 · 10:30 AM", by: "Michael O." },
      { label: "Quote sent to customer", date: "May 20, 2026 · 11:15 AM" },
    ],
  },
  {
    id: "QT-2026-050",
    customer: "ABC Corporation",
    customerEmail: "john.doe@abc.com",
    customerPhone: "+234 801 234 5678",
    customerLocation: "Abuja, Nigeria",
    project: "Solar + Battery (15kVA)",
    amount: 7250000,
    status: "Viewed",
    created: "May 18, 2026",
    validUntil: "Jun 17, 2026",
    salesRep: "Sarah A.",
    paymentTerms: "50% Advance",
    warranty: "2 Years",
    items: [
      { name: "Solar Panel", description: "Jinko 550W Solar Panel", qty: 18, unitPrice: 145000 },
      { name: "Inverter", description: "Growatt 15kVA 3PH Inverter", qty: 1, unitPrice: 1850000 },
      { name: "Lithium Battery", description: "Pylontech 48V 100Ah", qty: 6, unitPrice: 620000 },
    ],
    customerNotes: "",
    timeline: [
      { label: "Quote created", date: "May 18, 2026 · 09:00 AM", by: "Sarah A." },
      { label: "Quote sent to customer", date: "May 18, 2026 · 09:40 AM" },
      { label: "Quote viewed by customer", date: "May 19, 2026 · 03:20 PM" },
    ],
  },
  {
    id: "QT-2026-049",
    customer: "Sunray Energy",
    customerEmail: "info@sunrayenergy.com",
    customerPhone: "+234 806 234 5678",
    customerLocation: "Lagos Island, Lagos",
    project: "Commercial Solar 30kW",
    amount: 18600000,
    status: "Approved",
    created: "May 15, 2026",
    validUntil: "Jun 14, 2026",
    salesRep: "Michael O.",
    paymentTerms: "60% Advance",
    warranty: "2 Years",
    items: [
      { name: "Solar Panel", description: "Jinko 550W Solar Panel", qty: 55, unitPrice: 145000 },
      { name: "Inverter", description: "Growatt 30kW 3PH Inverter", qty: 1, unitPrice: 3200000 },
      { name: "Lithium Battery", description: "Pylontech 48V 100Ah", qty: 15, unitPrice: 620000 },
      { name: "Mounting System", description: "Aluminium Roof Mount", qty: 1, unitPrice: 950000 },
      { name: "Cables & Accessories", description: "DC/AC Cables, Connectors", qty: 1, unitPrice: 650000 },
    ],
    customerNotes: "Kindly include extended warranty for inverters.",
    timeline: [
      { label: "Quote created", date: "May 15, 2026 · 10:30 AM", by: "Michael O." },
      { label: "Quote sent to customer", date: "May 15, 2026 · 11:02 AM" },
      { label: "Quote viewed by customer", date: "May 16, 2026 · 08:40 AM" },
      { label: "Quote approved by customer", date: "May 17, 2026 · 02:15 PM" },
    ],
  },
  {
    id: "QT-2026-048",
    customer: "Lagos State University",
    customerEmail: "bola.ahmed@lasu.edu.ng",
    customerPhone: "+234 803 345 6789",
    customerLocation: "Ojo, Lagos",
    project: "Solar System 20kW",
    amount: 11200000,
    status: "Draft",
    created: "May 10, 2026",
    validUntil: "Jun 9, 2026",
    salesRep: "David I.",
    paymentTerms: "Not set",
    warranty: "2 Years",
    items: [
      { name: "Solar Panel", description: "Jinko 550W Solar Panel", qty: 36, unitPrice: 145000 },
      { name: "Inverter", description: "Growatt 20kW 3PH Inverter", qty: 1, unitPrice: 2400000 },
    ],
    customerNotes: "",
    timeline: [{ label: "Quote drafted", date: "May 10, 2026 · 04:00 PM", by: "David I." }],
  },
  {
    id: "QT-2026-047",
    customer: "Dove Hotel",
    customerEmail: "reservations@dovehotel.com",
    customerPhone: "+234 807 678 9012",
    customerLocation: "Ikeja, Lagos",
    project: "Backup Power System",
    amount: 2950000,
    status: "Expired",
    created: "Apr 25, 2026",
    validUntil: "May 25, 2026",
    salesRep: "Sarah A.",
    paymentTerms: "100% Advance",
    warranty: "1 Year",
    items: [{ name: "Lithium Battery", description: "Pylontech 48V 100Ah", qty: 4, unitPrice: 620000 }],
    customerNotes: "",
    timeline: [
      { label: "Quote created", date: "Apr 25, 2026 · 01:00 PM", by: "Sarah A." },
      { label: "Quote sent to customer", date: "Apr 25, 2026 · 01:30 PM" },
      { label: "Quote expired", date: "May 25, 2026" },
    ],
  },
];

export function getQuote(id: string): Quote | undefined {
  return QUOTES.find((q) => q.id === id);
}

export interface Milestone {
  key: string;
  label: string;
  status: "done" | "in_progress" | "pending";
  weekStart: number; // 0-indexed week within the project's ~7 week span
  weekSpan: number;
}

export interface Project {
  id: string;
  name: string;
  customer: string;
  location: string;
  manager: string;
  startDate: string;
  endDate: string;
  systemSize: string;
  progress: number;
  status: "Planning" | "In Progress" | "Installation" | "Handover" | "Completed";
  value: number;
  amountPaid: number;
  milestones: Milestone[];
  siteAddress: string;
  siteContact: string;
  siteContactPhone: string;
  installationChecklist: { key: string; label: string; status: "done" | "in_progress" | "pending" }[];
  installationNotes: string;
  handover?: {
    date: string;
    engineer: string;
    warrantyStart: string;
    warrantyPeriod: string;
    checklist: { key: string; label: string; done: boolean }[];
    documents: string[];
  };
}

export const PROJECTS: Project[] = [
  {
    id: "PRJ-2026-020",
    name: "Commercial Solar 30kW",
    customer: "Sunray Energy",
    location: "Lagos, Nigeria",
    manager: "Michael O.",
    startDate: "May 15, 2026",
    endDate: "Jun 30, 2026",
    systemSize: "30kW",
    progress: 65,
    status: "In Progress",
    value: 22145000,
    amountPaid: 13287000,
    siteAddress: "Sunray Energy Office, Victoria Island, Lagos",
    siteContact: "Ibrahim Musa",
    siteContactPhone: "+234 802 123 4567",
    milestones: [
      { key: "m1", label: "Project Initiation", status: "done", weekStart: 0, weekSpan: 1 },
      { key: "m2", label: "Site Assessment", status: "done", weekStart: 0, weekSpan: 2 },
      { key: "m3", label: "System Design & Approval", status: "done", weekStart: 1, weekSpan: 2 },
      { key: "m4", label: "Procurement", status: "in_progress", weekStart: 2, weekSpan: 2 },
      { key: "m5", label: "Installation", status: "pending", weekStart: 3, weekSpan: 2 },
      { key: "m6", label: "Testing & Commissioning", status: "pending", weekStart: 4, weekSpan: 1 },
      { key: "m7", label: "Handover", status: "pending", weekStart: 5, weekSpan: 1 },
    ],
    installationChecklist: [
      { key: "prep", label: "Site Preparation", status: "done" },
      { key: "mount", label: "Mounting Structure", status: "done" },
      { key: "panels", label: "Solar Panels Installation", status: "in_progress" },
      { key: "inverter", label: "Inverter Installation", status: "done" },
      { key: "battery", label: "Battery Installation", status: "in_progress" },
      { key: "wiring", label: "Electrical Wiring", status: "pending" },
      { key: "testing", label: "System Testing", status: "pending" },
      { key: "inspection", label: "Final Inspection", status: "pending" },
    ],
    installationNotes: "Panel installation at 70% complete. Inverter testing scheduled for next week.",
  },
  {
    id: "PRJ-2026-019",
    name: "10kVA Hybrid System",
    customer: "Greenfield Ltd",
    location: "Lagos, Nigeria",
    manager: "Michael O.",
    startDate: "May 14, 2026",
    endDate: "Jun 20, 2026",
    systemSize: "10kVA",
    progress: 40,
    status: "In Progress",
    value: 8450000,
    amountPaid: 5070000,
    siteAddress: "Greenfield Ltd Factory, Ikeja, Lagos",
    siteContact: "Tunde Adeyemi",
    siteContactPhone: "+234 802 123 4567",
    milestones: [
      { key: "m1", label: "Project Initiation", status: "done", weekStart: 0, weekSpan: 1 },
      { key: "m2", label: "Site Assessment", status: "done", weekStart: 0, weekSpan: 1 },
      { key: "m3", label: "System Design & Approval", status: "in_progress", weekStart: 1, weekSpan: 2 },
      { key: "m4", label: "Procurement", status: "pending", weekStart: 2, weekSpan: 2 },
      { key: "m5", label: "Installation", status: "pending", weekStart: 3, weekSpan: 2 },
      { key: "m6", label: "Testing & Commissioning", status: "pending", weekStart: 4, weekSpan: 1 },
      { key: "m7", label: "Handover", status: "pending", weekStart: 5, weekSpan: 1 },
    ],
    installationChecklist: [
      { key: "prep", label: "Site Preparation", status: "pending" },
      { key: "mount", label: "Mounting Structure", status: "pending" },
      { key: "panels", label: "Solar Panels Installation", status: "pending" },
      { key: "inverter", label: "Inverter Installation", status: "pending" },
      { key: "battery", label: "Battery Installation", status: "pending" },
      { key: "wiring", label: "Electrical Wiring", status: "pending" },
      { key: "testing", label: "System Testing", status: "pending" },
      { key: "inspection", label: "Final Inspection", status: "pending" },
    ],
    installationNotes: "Awaiting design approval before installation begins.",
  },
  {
    id: "PRJ-2026-018",
    name: "Solar + Battery (15kVA)",
    customer: "ABC Corporation",
    location: "Abuja, Nigeria",
    manager: "Sarah A.",
    startDate: "Apr 20, 2026",
    endDate: "May 25, 2026",
    systemSize: "15kVA",
    progress: 20,
    status: "Planning",
    value: 7250000,
    amountPaid: 3625000,
    siteAddress: "ABC Corporation HQ, Wuse II, Abuja",
    siteContact: "John Doe",
    siteContactPhone: "+234 801 234 5678",
    milestones: [
      { key: "m1", label: "Project Initiation", status: "done", weekStart: 0, weekSpan: 1 },
      { key: "m2", label: "Site Assessment", status: "in_progress", weekStart: 0, weekSpan: 2 },
      { key: "m3", label: "System Design & Approval", status: "pending", weekStart: 1, weekSpan: 2 },
      { key: "m4", label: "Procurement", status: "pending", weekStart: 2, weekSpan: 2 },
      { key: "m5", label: "Installation", status: "pending", weekStart: 3, weekSpan: 2 },
      { key: "m6", label: "Testing & Commissioning", status: "pending", weekStart: 4, weekSpan: 1 },
      { key: "m7", label: "Handover", status: "pending", weekStart: 5, weekSpan: 1 },
    ],
    installationChecklist: [
      { key: "prep", label: "Site Preparation", status: "pending" },
      { key: "mount", label: "Mounting Structure", status: "pending" },
      { key: "panels", label: "Solar Panels Installation", status: "pending" },
      { key: "inverter", label: "Inverter Installation", status: "pending" },
      { key: "battery", label: "Battery Installation", status: "pending" },
      { key: "wiring", label: "Electrical Wiring", status: "pending" },
      { key: "testing", label: "System Testing", status: "pending" },
      { key: "inspection", label: "Final Inspection", status: "pending" },
    ],
    installationNotes: "Site assessment in progress.",
  },
  {
    id: "PRJ-2026-017",
    name: "Solar System 20kW",
    customer: "Lagos State University",
    location: "Lagos, Nigeria",
    manager: "David I.",
    startDate: "Apr 10, 2026",
    endDate: "Jun 15, 2026",
    systemSize: "20kW",
    progress: 80,
    status: "Installation",
    value: 11200000,
    amountPaid: 8960000,
    siteAddress: "LASU Main Campus, Ojo, Lagos",
    siteContact: "Bola Ahmed",
    siteContactPhone: "+234 803 345 6789",
    milestones: [
      { key: "m1", label: "Project Initiation", status: "done", weekStart: 0, weekSpan: 1 },
      { key: "m2", label: "Site Assessment", status: "done", weekStart: 0, weekSpan: 1 },
      { key: "m3", label: "System Design & Approval", status: "done", weekStart: 1, weekSpan: 1 },
      { key: "m4", label: "Procurement", status: "done", weekStart: 2, weekSpan: 1 },
      { key: "m5", label: "Installation", status: "in_progress", weekStart: 3, weekSpan: 2 },
      { key: "m6", label: "Testing & Commissioning", status: "pending", weekStart: 5, weekSpan: 1 },
      { key: "m7", label: "Handover", status: "pending", weekStart: 6, weekSpan: 1 },
    ],
    installationChecklist: [
      { key: "prep", label: "Site Preparation", status: "done" },
      { key: "mount", label: "Mounting Structure", status: "done" },
      { key: "panels", label: "Solar Panels Installation", status: "done" },
      { key: "inverter", label: "Inverter Installation", status: "done" },
      { key: "battery", label: "Battery Installation", status: "in_progress" },
      { key: "wiring", label: "Electrical Wiring", status: "in_progress" },
      { key: "testing", label: "System Testing", status: "pending" },
      { key: "inspection", label: "Final Inspection", status: "pending" },
    ],
    installationNotes: "Battery installation and wiring underway. On track for testing next week.",
  },
  {
    id: "PRJ-2026-016",
    name: "Backup Power System",
    customer: "Dove Hotel",
    location: "Lagos, Nigeria",
    manager: "Daniel Brown",
    startDate: "Mar 1, 2026",
    endDate: "Apr 5, 2026",
    systemSize: "N/A",
    progress: 10,
    status: "Planning",
    value: 6250000,
    amountPaid: 1250000,
    siteAddress: "Dove Hotel, Ikeja, Lagos",
    siteContact: "Reservations Manager",
    siteContactPhone: "+234 807 678 9012",
    milestones: [
      { key: "m1", label: "Project Initiation", status: "done", weekStart: 0, weekSpan: 1 },
      { key: "m2", label: "Site Assessment", status: "pending", weekStart: 1, weekSpan: 1 },
      { key: "m3", label: "System Design & Approval", status: "pending", weekStart: 2, weekSpan: 1 },
      { key: "m4", label: "Procurement", status: "pending", weekStart: 3, weekSpan: 1 },
      { key: "m5", label: "Installation", status: "pending", weekStart: 4, weekSpan: 1 },
      { key: "m6", label: "Testing & Commissioning", status: "pending", weekStart: 5, weekSpan: 1 },
      { key: "m7", label: "Handover", status: "pending", weekStart: 6, weekSpan: 1 },
    ],
    installationChecklist: [
      { key: "prep", label: "Site Preparation", status: "pending" },
      { key: "mount", label: "Mounting Structure", status: "pending" },
      { key: "panels", label: "Solar Panels Installation", status: "pending" },
      { key: "inverter", label: "Inverter Installation", status: "pending" },
      { key: "battery", label: "Battery Installation", status: "pending" },
      { key: "wiring", label: "Electrical Wiring", status: "pending" },
      { key: "testing", label: "System Testing", status: "pending" },
      { key: "inspection", label: "Final Inspection", status: "pending" },
    ],
    installationNotes: "Awaiting site assessment scheduling.",
  },
  {
    id: "PRJ-2026-015",
    name: "Solar Installation 8kW",
    customer: "Femi Residence",
    location: "Lagos, Nigeria",
    manager: "Daniel Brown",
    startDate: "May 5, 2026",
    endDate: "May 30, 2026",
    systemSize: "8kW",
    progress: 100,
    status: "Completed",
    value: 6250000,
    amountPaid: 6250000,
    siteAddress: "Femi Residence, Lekki, Lagos",
    siteContact: "Femi Residence",
    siteContactPhone: "+234 800 123 4567",
    milestones: [
      { key: "m1", label: "Project Initiation", status: "done", weekStart: 0, weekSpan: 1 },
      { key: "m2", label: "Site Assessment", status: "done", weekStart: 0, weekSpan: 1 },
      { key: "m3", label: "System Design & Approval", status: "done", weekStart: 1, weekSpan: 1 },
      { key: "m4", label: "Procurement", status: "done", weekStart: 1, weekSpan: 1 },
      { key: "m5", label: "Installation", status: "done", weekStart: 2, weekSpan: 1 },
      { key: "m6", label: "Testing & Commissioning", status: "done", weekStart: 3, weekSpan: 1 },
      { key: "m7", label: "Handover", status: "done", weekStart: 3, weekSpan: 1 },
    ],
    installationChecklist: [
      { key: "prep", label: "Site Preparation", status: "done" },
      { key: "mount", label: "Mounting Structure", status: "done" },
      { key: "panels", label: "Solar Panels Installation", status: "done" },
      { key: "inverter", label: "Inverter Installation", status: "done" },
      { key: "battery", label: "Battery Installation", status: "done" },
      { key: "wiring", label: "Electrical Wiring", status: "done" },
      { key: "testing", label: "System Testing", status: "done" },
      { key: "inspection", label: "Final Inspection", status: "done" },
    ],
    installationNotes: "Installation complete and handed over.",
    handover: {
      date: "May 30, 2026",
      engineer: "Daniel Brown",
      warrantyStart: "May 30, 2026",
      warrantyPeriod: "2 Years",
      checklist: [
        { key: "install", label: "System Installation Completed", done: true },
        { key: "tested", label: "System Tested & Verified", done: true },
        { key: "training", label: "Customer Training Completed", done: true },
        { key: "docs", label: "Documentation Provided", done: true },
        { key: "warranty", label: "Warranty Certificate Issued", done: true },
        { key: "signed", label: "Handover Form Signed", done: true },
      ],
      documents: ["User Manual", "Warranty Certificate", "System Diagram", "Maintenance Guide", "Handover Report"],
    },
  },
];

export function getProjectRecord(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}

export interface MaintenanceRecord {
  id: string;
  project: string;
  customer: string;
  type: "Preventive" | "Corrective";
  scheduleDate: string;
  engineer: string;
  status: "Upcoming" | "In Progress" | "Completed";
}

export const MAINTENANCE_RECORDS: MaintenanceRecord[] = [
  { id: "MAINT-2026-032", project: "Commercial Solar 30kW", customer: "Sunray Energy", type: "Preventive", scheduleDate: "Jun 5, 2026", engineer: "Ibrahim Musa", status: "Upcoming" },
  { id: "MAINT-2026-031", project: "10kVA Hybrid System", customer: "Greenfield Ltd", type: "Preventive", scheduleDate: "Jun 7, 2026", engineer: "Daniel Brown", status: "Upcoming" },
  { id: "MAINT-2026-030", project: "Solar + Battery (15kVA)", customer: "ABC Corporation", type: "Corrective", scheduleDate: "Jun 4, 2026", engineer: "Chinedu N.", status: "In Progress" },
  { id: "MAINT-2026-029", project: "Solar System 20kW", customer: "Lagos State University", type: "Preventive", scheduleDate: "Jun 10, 2026", engineer: "Daniel Brown", status: "Upcoming" },
  { id: "MAINT-2026-028", project: "Backup Power System", customer: "Dove Hotel", type: "Preventive", scheduleDate: "Jun 12, 2026", engineer: "Ibrahim Musa", status: "Upcoming" },
  { id: "MAINT-2026-021", project: "Solar Installation 8kW", customer: "Femi Residence", type: "Preventive", scheduleDate: "May 10, 2026", engineer: "Daniel Brown", status: "Completed" },
];

export const PROJECTS_REPORT_STATS = {
  totalProjects: 16,
  inProgress: 7,
  completed: 2,
  onHold: 1,
  totalValue: 162400000,
  revenueThisMonth: 48700000,
};

export const PROJECT_STATUS_DISTRIBUTION = [
  { key: "planning", label: "Planning", count: 3, percent: 18.8, color: "#9ca3af" },
  { key: "in-progress", label: "In Progress", count: 7, percent: 43.8, color: "#0e7a3b" },
  { key: "installation", label: "Installation", count: 3, percent: 18.8, color: "#22c55e" },
  { key: "handover", label: "Handover", count: 1, percent: 6.3, color: "#fbbf24" },
  { key: "completed", label: "Completed", count: 2, percent: 6.3, color: "#0ea5e9" },
];

export const TOP_PROJECTS_BY_VALUE = [
  { rank: 1, name: "Commercial Solar 30kW", value: 22145000 },
  { rank: 2, name: "Solar + Battery (15kVA)", value: 17850000 },
  { rank: 3, name: "Solar System 20kW", value: 11200000 },
  { rank: 4, name: "10kVA Hybrid System", value: 8450000 },
  { rank: 5, name: "Backup Power System", value: 6250000 },
];
