import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SOLAR_CATEGORIES, getSolarCategory } from "@/lib/data/solar-solutions";

export function generateStaticParams() {
  return SOLAR_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getSolarCategory(category);
  return { title: cat ? `${cat.title} | Eljards Services Limited` : "Solar Solutions" };
}

export default async function SolarCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getSolarCategory(category);
  if (!cat) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <nav className="text-xs text-gray-500 mb-6">
        <Link href="/solar-solutions" className="hover:text-brand-primary">
          Solar Solutions
        </Link>{" "}
        / {cat.title}
      </nav>

      <div className="grid md:grid-cols-2 gap-10 items-center mb-14">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-4">
            {cat.title}
          </h1>
          <p className="text-gray-600 mb-6">{cat.intro}</p>
          <ul className="space-y-3 mb-8">
            {cat.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <img
          src={cat.heroImage}
          alt={cat.title}
          className="rounded-xl w-full h-72 object-cover"
        />
      </div>

      <div className="mb-14">
        <h2 className="text-center text-sm font-semibold tracking-wide text-gray-500 mb-6">
          WHAT&apos;S INCLUDED
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {cat.whatsIncluded.map((item) => (
            <div key={item.label} className="text-center">
              <item.icon className="w-6 h-6 text-brand-primary mx-auto mb-2" />
              <p className="text-sm font-medium text-brand-dark">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-bold text-brand-dark mb-1">
            Ready to power your {cat.tab.toLowerCase()}?
          </h3>
          <p className="text-sm text-gray-600">
            Get a free assessment and personalized quote.
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <Link href="/solar-assessment">
            <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap">
              Start Assessment
            </Button>
          </Link>
          <Link href="/solar-assessment/talk-to-expert">
            <Button
              variant="outline"
              className="border-gray-300 text-brand-dark rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap"
            >
              Talk to an Expert
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
