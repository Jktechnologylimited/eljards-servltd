import type { Metadata } from "next";
import { CheckCircle2, Calendar, Handshake, Wallet, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Example Proposal | Eljards Services Limited",
};

const included = [
  "Strategic assessment & analysis",
  "Customized strategy development",
  "Implementation roadmap",
  "Regular progress reviews",
  "Ongoing support & recommendations",
];

export default function ProposalExamplePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-amber-50 border border-amber-200 text-amber-800 text-sm rounded-md px-4 py-3 mb-8">
        This is an illustrative example of what a finished Eljards proposal looks
        like. Real proposals are prepared by our consulting team after a
        Request Consultation submission — that hand-off workflow lands with
        the CRM build.
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark mb-1">Your Proposal</h1>
          <p className="text-sm text-gray-500">Business Strategy Consulting</p>
        </div>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap">
          Download PDF ⭳
        </Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 text-sm text-gray-500 grid sm:grid-cols-2 gap-2">
        <p>Prepared for: <span className="text-brand-dark font-medium">Example Ltd.</span></p>
        <p>Proposal Reference: <span className="text-brand-dark font-medium">ELJ-PRO-2026-0826</span></p>
        <p>Date: <span className="text-brand-dark font-medium">
          {new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date())}
        </span></p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-500 mb-3">EXECUTIVE SUMMARY</h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          We propose a strategic engagement to help Example Ltd. achieve
          operational excellence, improve profitability, and drive sustainable
          growth. Our approach combines rigorous analysis with practical,
          implementation-ready recommendations tailored to your business.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { icon: Calendar, label: "Project Timeline", value: "6 – 8 Weeks" },
          { icon: Handshake, label: "Engagement Type", value: "Consulting" },
          { icon: Wallet, label: "Investment", value: "₦5,500,000" },
          { icon: Rocket, label: "Start Date", value: "Next Available Slot" },
        ].map((item) => (
          <div key={item.label} className="bg-gray-50 rounded-xl p-4 text-center">
            <item.icon className="w-5 h-5 text-brand-primary mx-auto mb-2" />
            <p className="text-[11px] text-gray-500">{item.label}</p>
            <p className="text-sm font-bold text-brand-dark">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
        <h2 className="text-sm font-semibold text-gray-500 mb-3">WHAT&apos;S INCLUDED</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
              <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="outline" className="border-gray-300 text-brand-dark rounded-lg px-6 py-3 text-sm font-semibold flex-1">
          Request Revision
        </Button>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold flex-1">
          Accept Proposal
        </Button>
      </div>
    </div>
  );
}
