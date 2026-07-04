// components/Testimonials.tsx
"use client";

import { motion } from "framer-motion";

const testimonialsData = {
  sectionTitle: "What They Say",
  items: [
    {
      key: "t1",
      quote:
        "Eljards made buying our company vehicles seamless from start to finish. Professional, honest, and reliable.",
      company: "Lagos Logistics Ltd",
    },
    {
      key: "t2",
      quote:
        "Our solar installation has cut our energy costs dramatically. The Eljards team was knowledgeable and efficient.",
      company: "Greenview Estates",
    },
    {
      key: "t3",
      quote:
        "Their business consulting helped us restructure and scale with confidence. Highly recommended.",
      company: "Nova Retail Group",
    },
  ],
};

export default function Testimonials() {
  const data = testimonialsData;

  return (
    <div className="bg-gray-100 py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
        {data.sectionTitle}
      </h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {data.items.map((testimonial, index) => (
          <motion.div
            key={testimonial.key}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
          >
            <p className="text-gray-700 italic mb-4">&quot;{testimonial.quote}&quot;</p>
            <p className="text-sm text-gray-500 font-medium">
              — {testimonial.company}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
