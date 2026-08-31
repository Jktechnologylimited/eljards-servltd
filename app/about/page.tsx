import type { Metadata } from "next";
import AboutUs from "@/components/AboutUs";
import GetStartedCTA from "@/components/home/GetStartedCTA";

export const metadata: Metadata = {
  title: "About Us | Eljards Services Limited",
  description:
    "Eljards Services Limited is a solar and business consulting company committed to powering lives and driving business growth.",
  alternates: { canonical: "https://eljardsltdservices.com/about" },
  openGraph: {
    title: "About Eljards Services Limited",
    description:
      "Eljards Services Limited is a solar and business consulting company committed to powering lives and driving business growth.",
    url: "https://eljardsltdservices.com/about",
    siteName: "Eljards Services Limited",
    locale: "en_NG",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutUs />
      <GetStartedCTA />
    </>
  );
}
