// lib/data/portal-demo.ts
// Demo data for the Customer Portal (Batch 05). The portal currently runs
// against this fixed demo persona ("John Doe") since real customer
// accounts/login ship in Build 02, and real per-customer data (solar
// systems, quotes, projects...) lands with the CRM/Projects builds once
// there's a database behind it. Orders are the one thing that IS real —
// see /portal/orders, which reads actual localStorage order history from
// the Batch 03 checkout flow.

export const DEMO_CUSTOMER = {
  fullName: "John Doe",
  email: "john.doe@example.com",
  phone: "+234 800 000 0000",
  company: "GreenTech Ltd",
  avatar: "/team/download.jpeg",
};

export const DASHBOARD_STATS = {
  activeSystems: 2,
  pendingQuotes: 1,
  orders: 3,
  openTickets: 1,
};

export const SOLAR_JOURNEY = {
  percentComplete: 65,
  steps: [
    { key: "assessment", label: "Assessment Completed", done: true },
    { key: "quote", label: "Quote Received", done: true },
    { key: "survey", label: "Site Survey", done: true },
    { key: "installation", label: "Installation", done: false },
    { key: "handover", label: "Handover", done: false },
  ],
};

export const RECENT_ACTIVITY = [
  { key: "a1", text: "Quote #QT-2024-015 has been sent", time: "May 10, 2026 · 10:30 AM" },
  { key: "a2", text: "Payment received for Order #ORD-10045", time: "May 9, 2026 · 02:15 PM" },
  { key: "a3", text: "Project #PRJ-2024-008 installation scheduled", time: "May 6, 2026 · 11:20 AM" },
  { key: "a4", text: "Support ticket #TK-2451 updated", time: "May 7, 2026 · 04:45 PM" },
];

export const MY_SOLAR_SYSTEMS = [
  {
    key: "main-office",
    name: "Main Office System",
    location: "Lagos, Nigeria",
    image: "/areas/solarpanel.webp",
    capacity: "8.25 kWp",
    status: "Active",
    installedDate: "Apr 12, 2026",
  },
];

export const SYSTEM_METRICS = {
  status: "Online",
  capacity: "8.25 kWp",
  energyThisMonth: "1,245 kWh",
  changeFromLastMonth: "-12%",
  co2Offset: "1.02 t",
};

export const QUOTES = [
  { id: "QT-2026-015", date: "May 10, 2026", project: "10kVA Hybrid System", amount: 4850000, status: "Pending", expiryDate: "Jun 10, 2026" },
  { id: "QT-2026-012", date: "Apr 28, 2026", project: "Solar System + Batteries", amount: 7250000, status: "Approved", expiryDate: "May 28, 2026" },
  { id: "QT-2026-009", date: "Apr 15, 2026", project: "Commercial Solar 30kW", amount: 18600000, status: "Approved", expiryDate: "May 15, 2026" },
  { id: "QT-2026-006", date: "Apr 2, 2026", project: "Solar Assessment", amount: null, status: "Expired", expiryDate: "Apr 12, 2026" },
  { id: "QT-2026-003", date: "Mar 18, 2026", project: "Backup Power System", amount: 2950000, status: "Rejected", expiryDate: "Mar 28, 2026" },
];

export const PROJECTS = [
  { id: "PRJ-2026-008", name: "Office Solar Installation", location: "Lagos, Nigeria", progress: 65, status: "In Progress" },
  { id: "PRJ-2026-004", name: "Warehouse Solar System", location: "Ibadan, Oyo State", progress: 30, status: "Planning" },
  { id: "PRJ-2026-001", name: "Factory Solar 50kW", location: "Kano, Nigeria", progress: 100, status: "Completed" },
];

export const INVOICES = [
  { id: "INV-2026-045", date: "May 9, 2026", description: "Order #ORD-10045", amount: 2365000, status: "Paid", dueDate: "May 9, 2026" },
  { id: "INV-2026-042", date: "Apr 27, 2026", description: "Project #PRJ-2026-008", amount: 1250000, status: "Partially Paid", dueDate: "May 27, 2026" },
  { id: "INV-2026-038", date: "Apr 10, 2026", description: "Order #ORD-10018", amount: 1120000, status: "Paid", dueDate: "Apr 10, 2026" },
  { id: "INV-2026-031", date: "Mar 22, 2026", description: "Project #PRJ-2026-004", amount: 850000, status: "Overdue", dueDate: "Apr 21, 2026" },
];

export const TICKETS = [
  { id: "TK-2451", subject: "Inverter not powering on", status: "In Progress", updated: "May 20, 2026" },
  { id: "TK-2432", subject: "Battery backup issue", status: "Open", updated: "May 18, 2026" },
  { id: "TK-2410", subject: "System maintenance request", status: "Resolved", updated: "May 6, 2026" },
];

export const DOCUMENTS = [
  { id: "d1", name: "Installation Agreement.pdf", type: "Contract", relatedTo: "PRJ-2026-008", date: "May 9, 2026" },
  { id: "d2", name: "System Design Report.pdf", type: "Report", relatedTo: "PRJ-2026-008", date: "May 2, 2026" },
  { id: "d3", name: "Invoice INV-2026-045.pdf", type: "Invoice", relatedTo: "ORD-10045", date: "May 9, 2026" },
  { id: "d4", name: "Warranty Certificate.pdf", type: "Certificate", relatedTo: "Main Office System", date: "Apr 20, 2026" },
  { id: "d5", name: "Site Assessment Report.pdf", type: "Report", relatedTo: "ASM-2026-015", date: "Apr 15, 2026" },
];

export const NOTIFICATIONS = [
  { id: "n1", text: "Your payment for Invoice INV-2026-045 was successful.", time: "May 9, 2026 · 02:15 PM", read: false },
  { id: "n2", text: "Project #PRJ-2026-008 progress updated to 65%.", time: "May 8, 2026 · 11:00 AM", read: false },
  { id: "n3", text: "Your quote QT-2026-015 has been sent for review.", time: "May 10, 2026 · 10:30 AM", read: true },
  { id: "n4", text: "Support ticket #TK-2451 has a new response.", time: "May 8, 2026 · 09:45 AM", read: true },
];
