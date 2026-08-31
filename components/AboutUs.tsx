"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Award, Lightbulb, Users, Leaf } from "lucide-react";

const stats = [
  { key: "projects", number: "500+", label: "Projects Completed" },
  { key: "customers", number: "1000+", label: "Happy Customers" },
  { key: "years", number: "10+", label: "Years of Experience" },
];

const coreValues = [
  { key: "integrity", icon: Heart, label: "Integrity" },
  { key: "quality", icon: Award, label: "Quality" },
  { key: "innovation", icon: Lightbulb, label: "Innovation" },
  { key: "customer", icon: Users, label: "Customer Success" },
  { key: "sustainability", icon: Leaf, label: "Sustainability" },
];

const whyChoose = [
  { key: "equipment", label: "Quality Equipment" },
  { key: "team", label: "Expert Team" },
  { key: "service", label: "End-to-end Service" },
  { key: "support", label: "Reliable Support" },
  { key: "focused", label: "Customer Focused" },
];

export default function AboutUs() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      {/* Header + hero image */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-14">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-4">
            About Eljards Services Limited
          </h1>
          <p className="text-gray-600 mb-8">
            Eljards Services Limited is a solar and business consulting company
            committed to powering lives and driving business growth. We deliver
            quality solar systems, WISOLARS equipment and expert advisory services
            that help homes, businesses and organizations achieve sustainable
            energy independence and growth.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.key}>
                <p className="text-2xl sm:text-3xl font-bold text-brand-primary">{s.number}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <Image
            src="/team/Eljardsabout.JPG"
            alt="Eljards office"
            width={600}
            height={450}
            className="rounded-xl w-full h-80 object-cover"
          />
        </motion.div>
      </div>

      {/* Mission / Vision */}
      <div className="grid sm:grid-cols-2 gap-6 mb-14">
        <div className="bg-gray-50 rounded-xl p-6">
          <h2 className="text-sm font-semibold tracking-wide text-gray-500 mb-2">
            OUR MISSION
          </h2>
          <p className="text-brand-dark">
            To deliver innovative solar solutions and expert business advice that
            empower our clients to grow and thrive.
          </p>
        </div>
        <div className="bg-gray-50 rounded-xl p-6">
          <h2 className="text-sm font-semibold tracking-wide text-gray-500 mb-2">
            OUR VISION
          </h2>
          <p className="text-brand-dark">
            To be the leading solar solutions and business consulting company in
            Africa, trusted for excellence and impact.
          </p>
        </div>
      </div>

      {/* Core values */}
      <div className="mb-14">
        <h2 className="text-center text-sm font-semibold tracking-wide text-gray-500 mb-8">
          OUR CORE VALUES
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
          {coreValues.map((v) => (
            <div key={v.key} className="flex flex-col items-center gap-2">
              <v.icon className="w-6 h-6 text-brand-primary" />
              <span className="text-sm font-medium text-brand-dark">{v.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Why choose Eljards */}
      <div className="bg-brand-primary rounded-xl p-8">
        <h3 className="text-white text-lg font-bold text-center mb-6">
          Why Choose Eljards?
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
          {whyChoose.map((w) => (
            <div key={w.key} className="text-white/90 text-sm font-medium">
              {w.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
