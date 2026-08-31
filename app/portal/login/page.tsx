import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export const metadata = { title: "Customer Portal | Eljards Services Limited" };

export default function PortalLoginStub() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <Sparkles className="w-10 h-10 text-brand-primary mx-auto mb-4" />
      <h1 className="text-2xl font-bold text-brand-dark mb-3">
        Customer accounts are almost here
      </h1>
      <p className="text-gray-600 mb-8">
        The Eljards Customer Portal — track your solar systems, EVs, quotes,
        projects and support in one place — is being built now. Registration
        and sign-in open in the next build.
      </p>
      <Link href="/contact">
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-medium">
          Talk to Our Team in the Meantime
        </Button>
      </Link>
    </div>
  );
}
