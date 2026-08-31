import type { Metadata } from "next";
import ContactForm from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact Us | Eljards Services Limited",
  description:
    "We're here to answer your questions and provide the best solar and business consulting solutions for you.",
  alternates: { canonical: "https://eljardsltdservices.com/contact" },
  openGraph: {
    title: "Contact Eljards Services Limited",
    description:
      "We're here to answer your questions and provide the best solutions for you.",
    url: "https://eljardsltdservices.com/contact",
    siteName: "Eljards Services Limited",
    locale: "en_NG",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactForm />;
}
