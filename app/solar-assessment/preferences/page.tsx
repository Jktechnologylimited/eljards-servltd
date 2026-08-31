"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAssessment } from "@/components/solar/AssessmentContext";

const budgetRanges = [
  "Under ₦1,000,000",
  "₦1,000,000 – ₦3,000,000",
  "₦3,000,000 – ₦6,000,000",
  "₦6,000,000+",
];

const systemTypes = [
  { key: "grid-tied", label: "Grid-Tied", description: "Works alongside the national grid" },
  { key: "off-grid", label: "Off-Grid", description: "Fully independent of the grid" },
  { key: "hybrid", label: "Hybrid", description: "Solar, battery and grid combined" },
];

export default function PreferencesPage() {
  const router = useRouter();
  const { state, update } = useAssessment();

  useEffect(() => {
    if (!state.customerType) router.replace("/solar-assessment");
  }, [state.customerType, router]);

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-1">
        A few more preferences
      </h1>
      <p className="text-sm text-gray-500 text-center mb-8">
        This helps us tailor the right recommendation for you.
      </p>

      <label className="block text-sm font-medium text-brand-dark mb-2">
        Location (City, State)
      </label>
      <input
        type="text"
        value={state.location}
        onChange={(e) => update({ location: e.target.value })}
        placeholder="e.g. Lagos, Nigeria"
        className="w-full border border-gray-300 rounded-md px-3 py-2 mb-8 focus:outline-none focus:ring-2 focus:ring-brand-primary"
      />

      <label className="block text-sm font-medium text-brand-dark mb-2">
        Budget Range
      </label>
      <select
        value={state.budgetRange}
        onChange={(e) => update({ budgetRange: e.target.value })}
        className="w-full border border-gray-300 rounded-md px-3 py-2 mb-8 focus:outline-none focus:ring-2 focus:ring-brand-primary"
      >
        <option value="">Select a budget range</option>
        {budgetRanges.map((b) => (
          <option key={b} value={b}>
            {b}
          </option>
        ))}
      </select>

      <label className="block text-sm font-medium text-brand-dark mb-2">
        System Type
      </label>
      <div className="grid sm:grid-cols-3 gap-3 mb-10">
        {systemTypes.map((t) => {
          const selected = state.systemType === t.label;
          return (
            <button
              key={t.key}
              onClick={() => update({ systemType: t.label })}
              className={`text-left rounded-lg border p-4 transition-colors ${
                selected
                  ? "border-brand-primary bg-brand-primary-light"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <p className="text-sm font-semibold text-brand-dark">{t.label}</p>
              <p className="text-xs text-gray-500">{t.description}</p>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => router.push("/solar-assessment/power-needs")}
          className="border-gray-300 text-brand-dark rounded-lg px-6"
        >
          ← Back
        </Button>
        <Button
          onClick={() => router.push("/solar-assessment/review")}
          disabled={!state.budgetRange || !state.systemType}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 disabled:opacity-50"
        >
          Continue →
        </Button>
      </div>
    </div>
  );
}
