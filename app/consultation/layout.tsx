import type { ReactNode } from "react";
import { ConsultationProvider } from "@/components/consulting/ConsultationContext";
import ConsultationStepper from "@/components/consulting/ConsultationStepper";

export default function ConsultationLayout({ children }: { children: ReactNode }) {
  return (
    <ConsultationProvider>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <ConsultationStepper />
        {children}
      </div>
    </ConsultationProvider>
  );
}
