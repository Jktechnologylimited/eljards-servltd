import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONSULTING_SERVICES, getConsultingService } from "@/lib/data/consulting-services";

export function generateStaticParams() {
  return CONSULTING_SERVICES.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service } = await params;
  const s = getConsultingService(service);
  return { title: s ? `${s.title} Consulting | Eljards Services Limited` : "Business Consulting" };
}

export default async function ConsultingServiceDetailPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const s = getConsultingService(service);
  if (!s) notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <nav className="text-xs text-gray-500 mb-6">
        <Link href="/services/business-consulting" className="hover:text-brand-primary">
          Consulting
        </Link>{" "}
        / {s.title}
      </nav>

      <div className="grid md:grid-cols-2 gap-10 items-center mb-14">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-4">
            {s.title} Consulting
          </h1>
          <p className="text-gray-600 mb-6">{s.intro}</p>
          <ul className="space-y-3">
            {s.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <img src={s.heroImage} alt={s.title} className="rounded-xl w-full h-72 object-cover" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-14">
        {s.benefits.map((b) => (
          <div key={b.title} className="bg-gray-50 rounded-xl p-5 text-center">
            <p className="text-sm font-bold text-brand-dark mb-1">{b.title}</p>
            <p className="text-xs text-gray-500">{b.description}</p>
          </div>
        ))}
      </div>

      <div className="mb-14">
        <h2 className="text-center text-sm font-semibold tracking-wide text-gray-500 mb-6">
          WHO WE HELP
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {s.whoWeHelp.map((w) => (
            <span
              key={w}
              className="bg-white border border-gray-200 rounded-full px-5 py-2 text-sm font-medium text-brand-dark"
            >
              {w}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-brand-primary rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-white text-lg font-bold mb-1">
            Ready to build your winning strategy?
          </h3>
          <p className="text-white/80 text-sm">
            Let&apos;s discuss your business goals.
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <Link href={`/consultation?service=${s.slug}`}>
            <Button className="bg-white text-brand-primary-dark hover:bg-gray-100 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap">
              Request Consultation
            </Button>
          </Link>
          <Link href="/services/business-consulting">
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap"
            >
              View All Services
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
