// components/Services.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const servicesData = {
  title: "Our Services",
  items: [
    {
      key: "automobile",
      image: "/automobile/pexels-pashal-337909.jpg",
      title: "Automobile Sales & Services",
      description:
        "Quality vehicle sourcing, sales, and after-sales support you can trust — built around your needs and budget.",
      buttonText: "Explore Automobile",
      buttonLink: "/services",
    },
    {
      key: "solar",
      image: "/areas/solarpanel.webp",
      title: "Renewable Energy Solutions",
      description:
        "Reliable solar installation and consulting to power Nigerian homes and businesses sustainably.",
      buttonText: "Explore Solar",
      buttonLink: "/services/renewable-energy",
    },
  ],
};

export default function Services() {
  const data = servicesData;

  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        {data.title}
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {data.items.map((item) => (
          <motion.div
            key={item.key}
            className="service-card p-6 bg-white shadow-lg rounded-lg hover:shadow-xl transition duration-300"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="mb-4">
              <Image
                src={item.image}
                alt={item.title}
                width={600}
                height={300}
                className="w-full h-48 object-cover rounded-t-lg"
              />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              {item.title}
            </h2>
            <p className="text-gray-700 mb-4">{item.description}</p>
            <Link
              href={item.buttonLink}
              className="block px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-blue-600 rounded-md hover:bg-blue-700 hover:text-white transition-colors text-center"
            >
              {item.buttonText}
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
