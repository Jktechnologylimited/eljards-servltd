"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const logos = [
  "/logos/wisolar.png",
 
];

export default function ClientLogos() {
  return (
    <div className="relative overflow-hidden bg-gray-100 py-6">
        <h2 className="text-4xl font-bold text-center mb-10"></h2>
      <div className="w-full flex justify-center">
        <motion.div
          className="flex space-x-10"
          initial={{ x: "100%" }}
          animate={{ x: "-100%" }}
          transition={{  ease: "linear",
            duration: 900, // Adjust speedrepeat: Infinity,
          }}
        >
          {logos.concat(logos).map((logo, index) => (
            <Image
              key={index}
              src={logo}
              alt="Client Logo"
              width={50}
              height={50}
              className="object-contain"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
