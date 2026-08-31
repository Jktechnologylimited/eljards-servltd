import React from "react";
import type { Metadata } from "next";

import HomeHero from "@/components/home/HomeHero";
import WhatCanWeHelp from "@/components/home/WhatCanWeHelp";
import SolarSolutions from "@/components/home/SolarSolutions";
import TestimonialCarousel from "@/components/home/TestimonialCarousel";
import TrustedBrands from "@/components/home/TrustedBrands";
import GetStartedCTA from "@/components/home/GetStartedCTA";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://eljardsltdservices.com",
    languages: {
      "en-US": "/en-US",
      "en-GB": "/en-GB",
    },
  },
  openGraph: {
    title: "Eljards Services Limited | Power Your Home. Grow Your Business.",
    description:
      "Solar solutions, quality equipment and expert consulting to power and grow your world.",
    url: "https://eljardsltdservices.com",
    siteName: "Eljards Services Limited",
    images: [
      {
        url: "/logos/eljardslogo.png",
        width: 800,
        height: 600,
        alt: "Eljards Services Limited",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  title: "Eljards Services Limited | Solar Energy & Business Consulting in Nigeria",
  description:
    "Solar solutions, quality equipment and expert consulting to power and grow your world.",
  keywords: [
    "Eljards Services Limited",
    "solar energy Nigeria",
    "business consulting Nigeria",
    "WISOLARS Nigeria",
  ],
  authors: [{ name: "ECA" }],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const Page = () => {
  return (
    <div>
      <HomeHero />
      <WhatCanWeHelp />
      <SolarSolutions />
      <TestimonialCarousel />
      <TrustedBrands />
      <GetStartedCTA />
    </div>
  );
};

export default Page;

