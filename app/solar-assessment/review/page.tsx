"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAssessment } from "@/components/solar/AssessmentContext";

const APPLIANCE_LABELS: Record<string, string> = {
  lights: "Lights",
  fans: "Fans",
  tv: "TV",
  fridge: "Refrigerator",
  ac: "Air Conditioner",
  washer: "Washing Machine",
  microwave: "Microwave",
  waterpump: "Water Pump",
  laptop: "Laptop",
  other: "Other",
};

function ReviewRow({
  label,
  value,
  editHref,
}: {
  label: string;
  value: string;
  editHref: string;
}) {
  return (
    <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm font-medium text-brand-dark">{value || "—"}</p>
      </div>
      <a href={editHref} className="text-xs font-semibold text-brand-primary hover:underline">
        EDIT
      </a>
    </div>
  );
}

export default function ReviewPage() {
  const router = useRouter();
  const { state } = useAssessment();

  useEffect(() => {
    if (!state.customerType) router.replace("/solar-assessment");
  }, [state.customerType, router]);

  const applianceLabels = state.appliances.map((a) => APPLIANCE_LABELS[a] ?? a).join(", ");

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-1">
        Review Your Information
      </h1>
      <p className="text-sm text-gray-500 text-center mb-8">
        Please confirm your details before we generate your recommendation.
      </p>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
        <p className="text-xs font-semibold tracking-wide text-gray-400 mb-2">
          YOUR DETAILS
        </p>
        <ReviewRow
          label="Customer Type"
          value={state.customerType === "residential" ? "Residential" : "Business"}
          editHref="/solar-assessment"
        />
        <ReviewRow label="Location" value={state.location} editHref="/solar-assessment/preferences" />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
        <p className="text-xs font-semibold tracking-wide text-gray-400 mb-2">
          POWER NEEDS
        </p>
        <ReviewRow
          label="Appliances Selected"
          value={`${state.appliances.length} appliances (${applianceLabels || "none"})`}
          editHref="/solar-assessment/power-needs"
        />
        <ReviewRow
          label="Backup Duration"
          value={state.backupDuration}
          editHref="/solar-assessment/power-needs"
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
        <p className="text-xs font-semibold tracking-wide text-gray-400 mb-2">
          PREFERENCES
        </p>
        <ReviewRow label="Budget Range" value={state.budgetRange} editHref="/solar-assessment/preferences" />
        <ReviewRow label="System Type" value={state.systemType} editHref="/solar-assessment/preferences" />
      </div>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => router.push("/solar-assessment/preferences")}
          className="border-gray-300 text-brand-dark rounded-lg px-6"
        >
          ← Back
        </Button>
        <Button
          onClick={() => router.push("/solar-assessment/results")}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6"
        >
          Get My Recommendation →
        </Button>
      </div>
    </div>
  );
}
