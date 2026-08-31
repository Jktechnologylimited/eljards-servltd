"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/consulting/ConsultationContext";
import { getConsultingService } from "@/lib/data/consulting-services";

export default function SubmittedPage() {
  const router = useRouter();
  const { state, referenceNumber } = useConsultation();

  useEffect(() => {
    if (!referenceNumber) router.replace("/consultation");
  }, [referenceNumber, router]);

  if (!referenceNumber) {
    return <div className="text-center text-gray-500 py-10">Redirecting...</div>;
  }

  const service = state.serviceSlug ? getConsultingService(state.serviceSlug) : undefined;

  return (
    <div className="text-center py-6">
      <div className="w-14 h-14 rounded-full bg-brand-primary-light flex items-center justify-center mx-auto mb-5">
        <CheckCircle2 className="w-8 h-8 text-brand-primary" />
      </div>
      <h1 className="text-2xl font-bold text-brand-dark mb-2">Thank You!</h1>
      <p className="text-gray-600 mb-8">
        Your consultation request has been submitted successfully. One of our
        experts will contact you within 24 hours.
      </p>

      <div className="bg-white border border-gray-200 rounded-xl p-6 text-left mb-8">
        <h2 className="text-xs font-semibold tracking-wide text-gray-400 mb-3">
          REQUEST SUMMARY
        </h2>
        <div className="grid grid-cols-2 gap-y-3 text-sm">
          <span className="text-gray-500">Reference Number</span>
          <span className="font-semibold text-brand-dark">{referenceNumber}</span>
          <span className="text-gray-500">Service Requested</span>
          <span className="font-medium text-brand-dark">{service?.title ?? "—"}</span>
          <span className="text-gray-500">Submitted On</span>
          <span className="font-medium text-brand-dark">
            {new Intl.DateTimeFormat("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            }).format(new Date())}
          </span>
        </div>
      </div>

      <p className="text-xs text-gray-400 mb-6">
        Curious what a finished proposal looks like?{" "}
        <Link href="/proposal-example" className="text-brand-primary font-semibold hover:underline">
          See an example
        </Link>
        .
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/services/business-consulting">
          <Button variant="outline" className="border-gray-300 text-brand-dark rounded-lg px-6 py-3 text-sm font-semibold w-full sm:w-auto">
            View All Services
          </Button>
        </Link>
        <Link href="/">
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold w-full sm:w-auto">
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
