import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ZohoChat from '@/components/ZohoChat'
// import WhatsAppFloatingChat from "@/components/WhatsappCustomerCare";
import Announcement from "@/components/Annoucement";

export const metadata: Metadata = {
  title: "Eljards Ltd Services | Solar Energy & Business Consulting in Nigeria",
  description:
    "Reliable solar power solutions and expert business consulting to drive progress for homes and businesses across Nigeria. Partnered with Wisolar.",
  keywords: [
    "solar energy",
    "business consulting",
    "Nigeria",
    "renewable energy",
    "startups",
  ],
  openGraph: {
    title: "Eljards Ltd Services",
    description:
      "Power your home and grow your business with Eljards’ solar solutions and consulting services.",
    url: "https://www.eljardsltdservices.com.ng",
    siteName: "Eljards Ltd Services",
    locale: "en_NG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
    <html lang="en-NG">
      <body className="text-gray-800">
<ZohoChat />
<Announcement/>
        {/* <WhatsAppFloatingChat /> */}
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
