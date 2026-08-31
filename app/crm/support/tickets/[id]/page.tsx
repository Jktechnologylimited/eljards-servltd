"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Send, Paperclip } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getTicket } from "@/lib/data/support-demo";

function statusVariant(status: string) {
  if (status === "Resolved" || status === "Closed") return "success" as const;
  if (status === "In Progress") return "warning" as const;
  return "default" as const;
}

function priorityVariant(priority: string) {
  if (priority === "High") return "destructive" as const;
  if (priority === "Medium") return "warning" as const;
  return "neutral" as const;
}

export default function StaffTicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const ticket = getTicket(id);
  const [reply, setReply] = useState("");
  const [messages, setMessages] = useState(ticket?.messages ?? []);

  if (!ticket) notFound();

  function sendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!reply.trim()) return;
    setMessages((m) => [...m, { from: "agent", author: "You (Agent)", text: reply, time: "Just now" }]);
    setReply("");
  }

  return (
    <div>
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/crm/support/tickets" className="hover:text-brand-primary">All Tickets</Link> / {ticket.id}
      </nav>

      <div className="flex flex-wrap items-center gap-3 mb-1">
        <h1 className="text-xl font-bold text-brand-dark">{ticket.subject}</h1>
        <Badge variant={priorityVariant(ticket.priority)}>{ticket.priority}</Badge>
        <Badge variant={statusVariant(ticket.status)}>{ticket.status}</Badge>
      </div>
      <p className="text-xs text-gray-400 mb-6">{ticket.id} · {ticket.customer} · Created {ticket.created}</p>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 mb-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "agent" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2.5 ${
                    m.from === "agent" ? "bg-brand-primary text-white" : "bg-gray-100 text-brand-dark"
                  }`}
                >
                  <p className="text-[11px] opacity-70 mb-1">{m.author}</p>
                  <p className="text-sm">{m.text}</p>
                  <p className="text-[10px] opacity-60 mt-1">{m.time}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={sendReply} className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl p-2">
            <button type="button" className="p-2 text-gray-400 hover:text-brand-primary" aria-label="Attach file">
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Reply to customer..."
              className="flex-1 text-sm px-2 py-1 focus:outline-none"
            />
            <button type="submit" className="p-2 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-md" aria-label="Send">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-xs font-semibold text-gray-400 mb-3">TICKET DETAILS</p>
            <ul className="space-y-2 text-xs">
              <li className="flex justify-between"><span className="text-gray-500">Category</span><span className="text-brand-dark font-medium">{ticket.category}</span></li>
              {ticket.product && <li className="flex justify-between"><span className="text-gray-500">Product</span><span className="text-brand-dark font-medium text-right">{ticket.product}</span></li>}
              {ticket.serialNumber && <li className="flex justify-between"><span className="text-gray-500">Serial Number</span><span className="text-brand-dark font-medium">{ticket.serialNumber}</span></li>}
              {ticket.location && <li className="flex justify-between"><span className="text-gray-500">Location</span><span className="text-brand-dark font-medium">{ticket.location}</span></li>}
            </ul>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-xs font-semibold text-gray-400 mb-3">ASSIGNMENT</p>
            <p className="text-sm text-brand-dark font-medium mb-3">
              {ticket.assignedTo ?? <span className="text-gray-400">Unassigned</span>}
            </p>
            <Button variant="outline" className="w-full border-gray-300 text-brand-dark text-sm rounded-md">
              {ticket.assignedTo ? "Reassign" : "Assign to Me"}
            </Button>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-xs font-semibold text-gray-400 mb-3">STATUS</p>
            <select
              defaultValue={ticket.status}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
              <option>Closed</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
