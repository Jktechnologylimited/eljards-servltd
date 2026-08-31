import Link from "next/link";
import { MessageSquare, Ticket, Wrench, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TICKETS } from "@/lib/data/support-demo";

function statusVariant(status: string) {
  if (status === "Resolved" || status === "Closed") return "success" as const;
  if (status === "In Progress") return "warning" as const;
  return "default" as const;
}

const actions = [
  {
    key: "chat",
    icon: MessageSquare,
    title: "Start a Live Chat",
    description: "Chat with our support team in real time.",
    buttonText: "Start Chat",
    href: "/portal/support/chat",
  },
  {
    key: "ticket",
    icon: Ticket,
    title: "Submit a Ticket",
    description: "Send us a message and we'll get back to you.",
    buttonText: "Create Ticket",
    href: "/portal/support/tickets",
  },
  {
    key: "service",
    icon: Wrench,
    title: "Service Request",
    description: "Request installation, maintenance or other field services.",
    buttonText: "Request Service",
    href: "/portal/support/service-request",
  },
  {
    key: "kb",
    icon: BookOpen,
    title: "Knowledge Base",
    description: "Find answers to common questions and guides.",
    buttonText: "Browse Articles",
    href: "/portal/support/knowledge-base",
  },
];

const RECENT_TICKETS = TICKETS.slice(0, 4);

export default function SupportPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Support Center</h1>
        <p className="text-xs text-gray-400 hidden sm:block">Average wait: 2 mins</p>
      </div>
      <p className="text-gray-500 mb-8">We&apos;re here to help. How can we assist you today?</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {actions.map((a) => (
          <div key={a.key} className="bg-white border border-gray-200 rounded-xl p-5 text-center">
            <a.icon className="w-6 h-6 text-brand-primary mx-auto mb-3" />
            <h2 className="text-sm font-bold text-brand-dark mb-1">{a.title}</h2>
            <p className="text-xs text-gray-500 mb-4">{a.description}</p>
            <Link
              href={a.href}
              className="inline-block text-xs font-semibold text-white bg-brand-primary rounded-md px-4 py-2 hover:bg-brand-primary-dark"
            >
              {a.buttonText}
            </Link>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-gray-500">MY RECENT TICKETS</h2>
        <Link href="/portal/support/tickets" className="text-xs font-semibold text-brand-primary hover:underline">
          View All Tickets →
        </Link>
      </div>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {RECENT_TICKETS.map((t) => (
          <Link
            key={t.id}
            href={`/portal/support/tickets/${t.id}`}
            className="flex items-center justify-between px-5 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50"
          >
            <div>
              <p className="text-sm font-medium text-brand-dark">{t.subject}</p>
              <p className="text-xs text-gray-400">
                {t.id} · Updated {t.updated}
              </p>
            </div>
            <Badge variant={statusVariant(t.status)}>{t.status}</Badge>
          </Link>
        ))}
      </div>
    </div>
  );
}
