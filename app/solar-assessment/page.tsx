"use client";

import { useRouter } from "next/navigation";
import { Home, Building2, ShieldCheck } from "lucide-react";
import { useAssessment } from "@/components/solar/AssessmentContext";

export default function AssessmentStartPage() {
  const router = useRouter();
  const { update } = useAssessment();

  function choose(type: "residential" | "business") {
    update({ customerType: type });
    router.push("/solar-assessment/power-needs");
  }

  return (
    <div>
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-brand-dark mb-3">
          Let&apos;s Find The Right Solar Solution For You
        </h1>
        <p className="text-gray-600">
          Answer a few simple questions and our experts will recommend the best
          solar system for your needs.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mb-8">
        <button
          onClick={() => choose("residential")}
          className="bg-white border border-gray-200 rounded-xl p-8 text-center hover:border-brand-primary hover:shadow-md transition-all"
        >
          <Home className="w-8 h-8 text-brand-primary mx-auto mb-4" />
          <p className="text-sm text-gray-500 mb-1">I need solar for my</p>
          <p className="text-lg font-bold text-brand-dark mb-4">Home</p>
          <span className="inline-block text-xs font-semibold text-white bg-brand-primary rounded-md px-4 py-2">
            RESIDENTIAL
          </span>
        </button>

        <button
          onClick={() => choose("business")}
          className="bg-white border border-gray-200 rounded-xl p-8 text-center hover:border-brand-primary hover:shadow-md transition-all"
        >
          <Building2 className="w-8 h-8 text-brand-primary mx-auto mb-4" />
          <p className="text-sm text-gray-500 mb-1">I need solar for my</p>
          <p className="text-lg font-bold text-brand-dark mb-4">Business</p>
          <span className="inline-block text-xs font-semibold text-white bg-brand-primary rounded-md px-4 py-2">
            BUSINESS
          </span>
        </button>
      </div>

      <div className="flex items-center gap-2 justify-center text-xs text-gray-500">
        <ShieldCheck className="w-4 h-4 text-brand-primary" />
        It only takes a few minutes and it&apos;s 100% free. No obligation. Just
        expert advice.
      </div>
    </div>
  );
}
