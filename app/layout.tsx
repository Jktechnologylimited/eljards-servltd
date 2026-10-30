import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import BusinessChat from '@/components/BusinessChat'
// import WhatsAppFloatingChat from "@/components/WhatsappCustomerCare";
import Announcement from "@/components/Annoucement";
import { CartProvider } from "@/components/commerce/CartContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eljards Services Limited | Solar, EVs, Charging & Business Consulting",
  description:
    "Powering homes, businesses and the future of mobility — solar energy, electric vehicles, EV charging and expert business consulting across Nigeria. Partnered with Wisolar.",
  keywords: [
    "solar energy",
    "electric vehicles",
    "EV charging",
    "business consulting",
    "Nigeria",
    "renewable energy",
  ],
  openGraph: {
    title: "Eljards Services Limited",
    description:
      "Powering homes. Businesses. And the future of mobility. Solar, EVs, EV charging and business consulting.",
    url: "https://www.eljardsltdservices.com.ng",
    siteName: "Eljards Services Limited",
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
    <html lang="en-NG" className={plusJakartaSans.variable}>
      <body className="text-gray-800">
<BusinessChat />
<Announcement/>
        {/* <WhatsAppFloatingChat /> */}
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
