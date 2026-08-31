"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/consulting/ConsultationContext";
import { getConsultingService } from "@/lib/data/consulting-services";

function ReviewRow({ label, value, editHref }: { label: string; value: string; editHref: string }) {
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
  const { state, submit } = useConsultation();

  useEffect(() => {
    if (!state.serviceSlug) router.replace("/consultation");
  }, [state.serviceSlug, router]);

  const service = state.serviceSlug ? getConsultingService(state.serviceSlug) : undefined;
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    setSubmitting(true);
    const ref = submit();

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: state.fullName,
          email: state.email,
          phone: state.phone,
          service: `Consultation Request ${ref} — ${service?.title ?? "General"}`,
          message: `Company: ${state.companyName} (${state.industry}, ${state.companySize})\nLocation: ${state.businessLocation}\nChallenges: ${state.challenges || "none given"}\nGoals: ${state.goals || "none given"}\nPreferred contact: ${state.preferredContact || "not specified"}`,
        }),
      });
    } catch {
      // notification is best-effort; the reference number still works
    }

    router.push("/consultation/submitted");
  }

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-1">
        Review Your Request
      </h1>
      <p className="text-sm text-gray-500 text-center mb-8">
        Please review your information before submitting.
      </p>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
        <p className="text-xs font-semibold tracking-wide text-gray-400 mb-2">SERVICE</p>
        <ReviewRow label="Service Selected" value={service?.title ?? ""} editHref="/consultation" />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
        <p className="text-xs font-semibold tracking-wide text-gray-400 mb-2">YOUR DETAILS</p>
        <ReviewRow label="Full Name" value={state.fullName} editHref="/consultation/your-details" />
        <ReviewRow label="Job Title" value={state.jobTitle} editHref="/consultation/your-details" />
        <ReviewRow label="Email" value={state.email} editHref="/consultation/your-details" />
        <ReviewRow label="Phone" value={state.phone} editHref="/consultation/your-details" />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
        <p className="text-xs font-semibold tracking-wide text-gray-400 mb-2">BUSINESS INFO</p>
        <ReviewRow label="Company" value={state.companyName} editHref="/consultation/business-info" />
        <ReviewRow label="Industry" value={state.industry} editHref="/consultation/business-info" />
        <ReviewRow label="Company Size" value={state.companySize} editHref="/consultation/business-info" />
        <ReviewRow label="Business Location" value={state.businessLocation} editHref="/consultation/business-info" />
        <ReviewRow label="Main Challenges" value={state.challenges} editHref="/consultation/business-info" />
        <ReviewRow label="Goals" value={state.goals} editHref="/consultation/business-info" />
      </div>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => router.push("/consultation/business-info")}
          className="border-gray-300 text-brand-dark rounded-lg px-6"
        >
          ← Back
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={submitting}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit Request →"}
        </Button>
      </div>
    </div>
  );
}
