"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/consulting/ConsultationContext";

export default function YourDetailsPage() {
  const router = useRouter();
  const { state, update } = useConsultation();

  useEffect(() => {
    if (!state.serviceSlug) router.replace("/consultation");
  }, [state.serviceSlug, router]);

  const canContinue = state.fullName && state.email && state.phone;

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-1">
        Your Details
      </h1>
      <p className="text-sm text-gray-500 text-center mb-8">
        Please share your contact information.
      </p>

      <div className="space-y-4 mb-10">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <Input value={state.fullName} onChange={(e) => update({ fullName: e.target.value })} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
          <Input value={state.jobTitle} onChange={(e) => update({ jobTitle: e.target.value })} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
          <Input type="email" value={state.email} onChange={(e) => update({ email: e.target.value })} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
          <Input value={state.phone} onChange={(e) => update({ phone: e.target.value })} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Contact Method</label>
          <div className="flex gap-4">
            {(["Email", "Phone", "WhatsApp"] as const).map((method) => (
              <label key={method} className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="radio"
                  checked={state.preferredContact === method}
                  onChange={() => update({ preferredContact: method })}
                  className="accent-brand-primary"
                />
                {method}
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">How did you hear about us?</label>
          <select
            value={state.howHeard}
            onChange={(e) => update({ howHeard: e.target.value })}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          >
            <option value="">Select an option</option>
            <option value="Search Engine">Search Engine</option>
            <option value="Social Media">Social Media</option>
            <option value="Referral">Referral</option>
            <option value="Event">Event</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => router.push("/consultation")}
          className="border-gray-300 text-brand-dark rounded-lg px-6"
        >
          ← Back
        </Button>
        <Button
          onClick={() => router.push("/consultation/business-info")}
          disabled={!canContinue}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 disabled:opacity-50"
        >
          Continue →
        </Button>
      </div>
    </div>
  );
}
