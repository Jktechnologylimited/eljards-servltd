"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/consulting/ConsultationContext";
import { CONSULTING_SERVICES } from "@/lib/data/consulting-services";

function ChooseServiceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { state, update } = useConsultation();

  useEffect(() => {
    const preselected = searchParams.get("service");
    if (preselected && !state.serviceSlug) {
      update({ serviceSlug: preselected });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-1">
        Choose a Service
      </h1>
      <p className="text-sm text-gray-500 text-center mb-8">
        Select the service you&apos;re interested in and we&apos;ll tailor the
        consultation to your needs.
      </p>

      <div className="grid sm:grid-cols-2 gap-3 mb-10">
        {CONSULTING_SERVICES.map((s) => {
          const selected = state.serviceSlug === s.slug;
          return (
            <button
              key={s.slug}
              onClick={() => update({ serviceSlug: s.slug })}
              className={`text-left rounded-lg border p-4 flex items-start gap-3 transition-colors ${
                selected
                  ? "border-brand-primary bg-brand-primary-light"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <s.icon className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-brand-dark">{s.title}</p>
                <p className="text-xs text-gray-500">{s.shortDescription}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => router.push("/services/business-consulting")}
          className="border-gray-300 text-brand-dark rounded-lg px-6"
        >
          Cancel
        </Button>
        <Button
          onClick={() => router.push("/consultation/your-details")}
          disabled={!state.serviceSlug}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 disabled:opacity-50"
        >
          Continue →
        </Button>
      </div>
    </div>
  );
}

export default function ChooseServicePage() {
  return (
    <Suspense fallback={<div className="text-center text-gray-500 py-10">Loading...</div>}>
      <ChooseServiceContent />
    </Suspense>
  );
}
