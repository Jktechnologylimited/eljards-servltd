// lib/data/support-demo.ts
// Demo data for Support & Communications (Batch 08) — shared between the
// customer-facing Support Center (/portal/support) and the internal
// Support Desk (/crm/support). Same "runs on fixed data until real backend
// + auth exist" scoping as the rest of the CRM/Portal demo modules.

export interface TicketMessage {
  from: "customer" | "agent";
  author: string;
  text: string;
  time: string;
  attachment?: string;
}

export interface Ticket {
  id: string;
  subject: string;
  customer: string;
  category: string;
  priority: "Low" | "Medium" | "High";
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  created: string;
  updated: string;
  assignedTo: string | null;
  product?: string;
  serialNumber?: string;
  location?: string;
  messages: TicketMessage[];
}

export const TICKETS: Ticket[] = [
  {
    id: "TIC-2026-0456",
    subject: "Inverter not powering on",
    customer: "John Doe",
    category: "Equipment Issue",
    priority: "High",
    status: "In Progress",
    created: "May 18, 2026",
    updated: "May 20, 2026",
    assignedTo: "Sarah A.",
    product: "Growatt 5KW Inverter",
    serialNumber: "INV-5K-24587",
    location: "Lagos, Nigeria",
    messages: [
      { from: "customer", author: "John Doe", text: "Hi, I'm having issues with my inverter. It shows error code E-102.", time: "10:30 AM" },
      { from: "agent", author: "Sarah A. — Support Agent", text: "I'm sorry to hear that. Let me check that for you. Can you share a photo of the display?", time: "10:32 AM" },
      { from: "customer", author: "John Doe", text: "Sure, attached below.", time: "10:33 AM", attachment: "inverter-display.jpg" },
      { from: "agent", author: "Sarah A. — Support Agent", text: "Thanks! I can see the issue. I'll guide you through a few troubleshooting steps.", time: "10:34 AM" },
    ],
  },
  {
    id: "TIC-2026-0432",
    subject: "Solar system monitoring issue",
    customer: "John Doe",
    category: "Monitoring",
    priority: "Medium",
    status: "Open",
    created: "May 19, 2026",
    updated: "May 19, 2026",
    assignedTo: null,
    product: "Eljards Monitoring App",
    serialNumber: "MON-APP-2201",
    location: "Lagos, Nigeria",
    messages: [{ from: "customer", author: "John Doe", text: "The monitoring app isn't showing today's energy data.", time: "09:10 AM" }],
  },
  {
    id: "TIC-2026-0398",
    subject: "Request for maintenance",
    customer: "John Doe",
    category: "Maintenance",
    priority: "Low",
    status: "Resolved",
    created: "May 15, 2026",
    updated: "May 15, 2026",
    assignedTo: "Daniel Brown",
    product: "8kW Solar System",
    location: "Lagos, Nigeria",
    messages: [
      { from: "customer", author: "John Doe", text: "Requesting routine maintenance on my system.", time: "08:00 AM" },
      { from: "agent", author: "Daniel Brown — Field Engineer", text: "Scheduled for May 15, completed. Panels cleaned and connections checked.", time: "03:00 PM" },
    ],
  },
  {
    id: "TIC-2026-0351",
    subject: "Billing inquiry",
    customer: "John Doe",
    category: "Billing",
    priority: "Low",
    status: "Closed",
    created: "May 10, 2026",
    updated: "May 10, 2026",
    assignedTo: "James Admin",
    product: "Invoice INV-2026-045",
    messages: [
      { from: "customer", author: "John Doe", text: "Can I get a copy of invoice INV-2026-045?", time: "11:00 AM" },
      { from: "agent", author: "James Admin", text: "Sent to your email on file.", time: "01:00 PM" },
    ],
  },
  {
    id: "TIC-2026-0487",
    subject: "Solar panel hotspots issue",
    customer: "Tunde Adeyemi",
    category: "Equipment Issue",
    priority: "High",
    status: "Open",
    created: "May 20, 2026",
    updated: "May 20, 2026",
    assignedTo: null,
    location: "Lagos, Nigeria",
    messages: [{ from: "customer", author: "Tunde Adeyemi", text: "Noticed hotspots forming on two panels.", time: "10:32 AM" }],
  },
  {
    id: "TIC-2026-0486",
    subject: "Battery not charging fully",
    customer: "Mary Johnson",
    category: "Equipment Issue",
    priority: "Medium",
    status: "Open",
    created: "May 20, 2026",
    updated: "May 20, 2026",
    assignedTo: null,
    location: "Lagos, Nigeria",
    messages: [{ from: "customer", author: "Mary Johnson", text: "Battery stops charging at 80%.", time: "10:31 AM" }],
  },
  {
    id: "TIC-2026-0485",
    subject: "Request for system upgrade",
    customer: "Greenfield Ltd",
    category: "Sales Inquiry",
    priority: "Low",
    status: "In Progress",
    created: "May 20, 2026",
    updated: "May 20, 2026",
    assignedTo: "Sarah A.",
    messages: [{ from: "customer", author: "Greenfield Ltd", text: "We'd like to add another 5kW to our current system.", time: "10:15 AM" }],
  },
  {
    id: "TIC-2026-0484",
    subject: "Monitoring app not working",
    customer: "Bola K.",
    category: "Monitoring",
    priority: "Medium",
    status: "In Progress",
    created: "May 20, 2026",
    updated: "May 20, 2026",
    assignedTo: "James O.",
    messages: [{ from: "customer", author: "Bola K.", text: "App crashes on launch.", time: "10:05 AM" }],
  },
  {
    id: "TIC-2026-0483",
    subject: "Invoice discrepancy",
    customer: "Okoro Industries",
    category: "Billing",
    priority: "Low",
    status: "Resolved",
    created: "May 19, 2026",
    updated: "May 20, 2026",
    assignedTo: "Sarah A.",
    messages: [{ from: "customer", author: "Okoro Industries", text: "Invoice amount doesn't match our quote.", time: "4:00 PM" }],
  },
];

export function getTicket(id: string): Ticket | undefined {
  return TICKETS.find((t) => t.id === id);
}

export const LIVE_CHAT_DEMO: TicketMessage[] = [
  { from: "customer", author: "You", text: "Hi, I'm having issues with my inverter. It shows error code E-102.", time: "10:30 AM" },
  { from: "agent", author: "Sarah A. — Support Agent", text: "Hello John! 👋 How can I help you today?", time: "10:30 AM" },
  { from: "agent", author: "Sarah A. — Support Agent", text: "I'm sorry to hear that. Let me check that for you. Can you share a photo of the display?", time: "10:32 AM" },
];

export const SUPPORT_DASHBOARD_STATS = {
  openTickets: 128,
  openChange: "+12% vs last 7 days",
  inProgress: 56,
  inProgressChange: "+8% vs last 7 days",
  unassigned: 12,
  unassignedChange: "-5% vs last 7 days",
  resolved7Days: 86,
  resolvedChange: "+19% vs last 7 days",
};

export const TICKETS_BY_STATUS = [
  { key: "open", label: "Open", count: 51, percent: 45, color: "#0e7a3b" },
  { key: "in-progress", label: "In Progress", count: 56, percent: 56, color: "#fbbf24" },
  { key: "resolved", label: "Resolved", count: 72, percent: 72, color: "#22c55e" },
  { key: "closed", label: "Closed", count: 26, percent: 26, color: "#9ca3af" },
];

export const TICKETS_BY_PRIORITY = [
  { key: "high", label: "High", count: 120 },
  { key: "medium", label: "Medium", count: 82 },
  { key: "low", label: "Low", count: 80 },
];

export const RECENT_SUPPORT_ACTIVITY = [
  { key: "a1", text: "New ticket TIC-2026-0487 created", time: "10:32 AM" },
  { key: "a2", text: "Ticket TIC-2026-0456 updated", time: "10:28 AM" },
  { key: "a3", text: "Live chat with John D. started", time: "10:25 AM" },
  { key: "a4", text: "Ticket TIC-2026-0432 resolved", time: "09:58 AM" },
];

export interface LiveChatSession {
  id: string;
  customerName: string;
  lastMessage: string;
  time: string;
  active: boolean;
}

export const LIVE_CHATS: LiveChatSession[] = [
  { id: "chat-1", customerName: "John D.", lastMessage: "Inverter showing E-102 error", time: "10:30 AM", active: true },
  { id: "chat-2", customerName: "Mary J.", lastMessage: "Need help with monitoring", time: "10:20 AM", active: true },
  { id: "chat-3", customerName: "Tunde A.", lastMessage: "Battery backup time low", time: "10:15 AM", active: false },
  { id: "chat-4", customerName: "Greenfield Ltd.", lastMessage: "Commercial system issue", time: "10:10 AM", active: true },
  { id: "chat-5", customerName: "Bola K.", lastMessage: "Installation support", time: "09:55 AM", active: false },
  { id: "chat-6", customerName: "Okoro Industries", lastMessage: "Invoice discrepancy", time: "09:40 AM", active: false },
];

export interface KnowledgeBaseArticle {
  key: string;
  title: string;
  category: string;
  views: string;
}

export const KNOWLEDGE_BASE_ARTICLES: KnowledgeBaseArticle[] = [
  { key: "kb1", title: "How to reset your inverter", category: "Step-by-step guide to reset Growatt inverters", views: "2.4K" },
  { key: "kb2", title: "Understanding error codes", category: "Common inverter error codes and solutions", views: "1.8K" },
  { key: "kb3", title: "Monitoring your solar system", category: "How to use the monitoring app effectively", views: "1.6K" },
  { key: "kb4", title: "Battery maintenance tips", category: "Best practices for battery care", views: "1.2K" },
  { key: "kb5", title: "What to do during a power outage", category: "Steps to take when the grid goes down", views: "980" },
  { key: "kb6", title: "Warranty claim process", category: "How to file a warranty claim for equipment", views: "870" },
];

export const COMMUNICATION_CHANNELS = [
  { key: "chat", label: "Live Chat", status: "Online", detail: "6 active" },
  { key: "email", label: "Email", status: "Online", detail: "support@eljards.com" },
  { key: "phone", label: "Phone", status: "Online", detail: "+234 800 000 0000" },
  { key: "whatsapp", label: "WhatsApp", status: "Not Connected", detail: "Enable to receive WhatsApp messages" },
];
