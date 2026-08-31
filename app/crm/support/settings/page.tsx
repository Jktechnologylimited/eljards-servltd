"use client";

import { useState } from "react";
import { MessageSquare, Mail, Phone, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMMUNICATION_CHANNELS } from "@/lib/data/support-demo";

const ICONS: Record<string, typeof Mail> = {
  chat: MessageSquare,
  email: Mail,
  phone: Phone,
  whatsapp: Smartphone,
};

export default function SupportSettingsPage() {
  const [connectedWhatsApp, setConnectedWhatsApp] = useState(false);

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Communication Channels</h1>
      <p className="text-gray-500 mb-6">Manage how customers reach your support team.</p>

      <div className="grid sm:grid-cols-2 gap-4">
        {COMMUNICATION_CHANNELS.map((c) => {
          const Icon = ICONS[c.key] ?? Mail;
          const isWhatsApp = c.key === "whatsapp";
          const connected = isWhatsApp ? connectedWhatsApp : true;

          return (
            <div key={c.key} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-primary-light flex items-center justify-center">
                    <Icon className="w-4 h-4 text-brand-primary-dark" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-dark">{c.label}</p>
                    <p className="text-xs text-gray-500">{c.detail}</p>
                  </div>
                </div>
                <span
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${
                    connected ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {connected ? "Online" : "Not Connected"}
                </span>
              </div>
              {isWhatsApp && !connectedWhatsApp && (
                <Button
                  onClick={() => setConnectedWhatsApp(true)}
                  className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md"
                >
                  Connect WhatsApp
                </Button>
              )}
            </div>
          );
        })}
      </div>

      {!connectedWhatsApp && (
        <p className="text-xs text-gray-400 mt-6">
          WhatsApp Business API integration requires a verified WhatsApp Business
          account. Connecting here is a UI demo — the real integration ships
          alongside the messaging infrastructure described in the platform plan.
        </p>
      )}
    </div>
  );
}
