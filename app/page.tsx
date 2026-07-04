import React from "react";
import type { Metadata } from "next";

import AboutUs from "@/components/AboutUs";
// import ClientLogos from "@/components/ClientsLogo";
import Hero from "@/components/Hero";
import OurServices from "@/components/ServicesComponent";
import Welcome from "@/components/Welcome";
import WhatTheySay from "@/components/WhatTheySay";
import Contact from "@/components/Contact";
import BlogPage from "./blog/page";


export const metadata: Metadata = {
  alternates: {
    canonical: "https://eljardsltdservices.com",
    languages: {
      "en-US": "/en-US",
      "en-GB": "/en-GB",
    },
  },
  openGraph: {
    title: "Eljards Ltd | Powering Your Home, Business & Drive",
    description:
      "From solar installations to car upgrades and business growth, Eljards Ltd is your trusted partner in transformation.",
    url: "https://eljardsltdservices.com",
    siteName: "Eljards Ltd Services",
    images: [
      {
        url: "/logos/eljardslogo.png",
        width: 800,
        height: 600,
        alt: "Eljards Ltd Services",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  title: "Eljards Ltd Services | Solar Energy & Business Consulting in Nigeria",
  description:
    "Empowering Nigerians with clean energy,  and strategic business growth. Discover how Eljards Ltd transforms lives and industries.",
  generator: "",
  applicationName: " Eljards Ltd Services",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Eljards Ltd Services",
    "solar energy Nigeria",

    "business consulting Nigeria",
    "WiSolar Nigeria",
  ],
  authors: [{ name: "ECA" }],
  creator: " ECA",
  publisher: " ECA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const page = () => {
  return (
    <div>
      <Hero />
      <Welcome />
      <AboutUs />

      <OurServices />
      <BlogPage/>
      <WhatTheySay />
      <Contact />
      {/* <ClientLogos /> */}
    </div>
  );
};

export default page;

