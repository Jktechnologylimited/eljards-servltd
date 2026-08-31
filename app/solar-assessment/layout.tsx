import type { ReactNode } from "react";
import { AssessmentProvider } from "@/components/solar/AssessmentContext";
import AssessmentStepper from "@/components/solar/AssessmentStepper";

export default function SolarAssessmentLayout({ children }: { children: ReactNode }) {
  return (
    <AssessmentProvider>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <AssessmentStepper />
        {children}
      </div>
    </AssessmentProvider>
  );
}
