"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, Paperclip, Smile } from "lucide-react";
import { LIVE_CHAT_DEMO } from "@/lib/data/support-demo";

export default function LiveChatPage() {
  const [messages, setMessages] = useState(LIVE_CHAT_DEMO);
  const [input, setInput] = useState("");

  function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((m) => [...m, { from: "customer", author: "You", text: input, time: "Just now" }]);
    setInput("");
    // Demo only — no live agent backend yet. Simulate an auto-reply so the
    // flow feels complete without pretending a human is really there.
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          from: "agent",
          author: "Sarah A. — Support Agent",
          text: "Thanks for the message! A member of our team will follow up shortly.",
          time: "Just now",
        },
      ]);
    }, 900);
  }

  return (
    <div className="max-w-2xl mx-auto">
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/portal/support" className="hover:text-brand-primary">Support</Link> / Live Chat
      </nav>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col h-[520px]">
        <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-brand-primary-light flex items-center justify-center text-brand-primary-dark text-xs font-bold">
            SA
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-dark">Sarah A. — Support Agent</p>
            <p className="text-[11px] text-green-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Online
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.from === "customer" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] rounded-lg px-4 py-2.5 ${
                  m.from === "customer" ? "bg-brand-primary text-white" : "bg-gray-100 text-brand-dark"
                }`}
              >
                <p className="text-sm">{m.text}</p>
                <p className={`text-[10px] mt-1 ${m.from === "customer" ? "text-white/70" : "text-gray-400"}`}>
                  {m.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-gray-100 px-4 py-3">
          <button type="button" className="p-2 text-gray-400 hover:text-brand-primary" aria-label="Attach file">
            <Paperclip className="w-4 h-4" />
          </button>
          <button type="button" className="p-2 text-gray-400 hover:text-brand-primary" aria-label="Emoji">
            <Smile className="w-4 h-4" />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 text-sm px-2 py-1 focus:outline-none"
          />
          <button type="submit" className="p-2 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-md" aria-label="Send">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
