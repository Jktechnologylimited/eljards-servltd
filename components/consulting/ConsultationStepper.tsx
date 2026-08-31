"use client";

import { usePathname } from "next/navigation";
import { Check } from "lucide-react";

const steps = [
  { key: "service", label: "Service", href: "/consultation" },
  { key: "your-details", label: "Your Details", href: "/consultation/your-details" },
  { key: "business-info", label: "Business Info", href: "/consultation/business-info" },
  { key: "review", label: "Review", href: "/consultation/review" },
  { key: "submitted", label: "Submitted", href: "/consultation/submitted" },
];

export default function ConsultationStepper() {
  const pathname = usePathname();
  const currentIndex = Math.max(0, steps.findIndex((s) => s.href === pathname));

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 py-8">
      {steps.map((step, i) => {
        const state = i < currentIndex ? "done" : i === currentIndex ? "active" : "pending";
        return (
          <div key={step.key} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                  state === "done"
                    ? "bg-brand-primary text-white"
                    : state === "active"
                    ? "bg-brand-primary text-white ring-4 ring-brand-primary-light"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {state === "done" ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span
                className={`text-[11px] hidden sm:block ${
                  state === "pending" ? "text-gray-400" : "text-brand-dark font-medium"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-6 sm:w-12 h-0.5 mx-1 ${i < currentIndex ? "bg-brand-primary" : "bg-gray-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
