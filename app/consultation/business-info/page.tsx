"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/consulting/ConsultationContext";

const COMPANY_SIZES = ["1 – 10 employees", "11 – 50 employees", "51 – 200 employees", "201+ employees"];
const INDUSTRIES = ["Retail", "Manufacturing", "Energy & Utilities", "Technology", "Healthcare", "Logistics", "Other"];

export default function BusinessInfoPage() {
  const router = useRouter();
  const { state, update } = useConsultation();

  useEffect(() => {
    if (!state.serviceSlug) router.replace("/consultation");
  }, [state.serviceSlug, router]);

  const canContinue = state.companyName && state.industry && state.companySize && state.businessLocation;

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-1">
        Tell us about your business
      </h1>
      <p className="text-sm text-gray-500 text-center mb-8">
        This helps us understand your needs better.
      </p>

      <div className="space-y-4 mb-10">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label>
            <Input value={state.companyName} onChange={(e) => update({ companyName: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Industry *</label>
            <select
              value={state.industry}
              onChange={(e) => update({ industry: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="">Select your industry</option>
              {INDUSTRIES.map((i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Size *</label>
            <select
              value={state.companySize}
              onChange={(e) => update({ companySize: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="">Select company size</option>
              {COMPANY_SIZES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business Location *</label>
            <Input
              value={state.businessLocation}
              onChange={(e) => update({ businessLocation: e.target.value })}
              placeholder="e.g. Lagos, Nigeria"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            What are your main challenges?
          </label>
          <Textarea
            value={state.challenges}
            onChange={(e) => update({ challenges: e.target.value })}
            rows={3}
            placeholder="Describe your current challenges..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            What are your goals?
          </label>
          <Textarea
            value={state.goals}
            onChange={(e) => update({ goals: e.target.value })}
            rows={3}
            placeholder="What do you want to achieve?"
          />
        </div>
      </div>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => router.push("/consultation/your-details")}
          className="border-gray-300 text-brand-dark rounded-lg px-6"
        >
          ← Back
        </Button>
        <Button
          onClick={() => router.push("/consultation/review")}
          disabled={!canContinue}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 disabled:opacity-50"
        >
          Continue →
        </Button>
      </div>
    </div>
  );
}
