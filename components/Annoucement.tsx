"use client";

import { motion } from "framer-motion";
import Link from "next/link";

// Set isActive to true and edit the fields below to show a site-wide announcement banner.
const announcementData = {
  isActive: false,
  title: "Get a free consultation on solar installation this month!",
  link: "/contact",
  linkText: "Learn More",
  backgroundColor: "#2563eb",
};

export default function Announcement() {
  const data = announcementData;

  if (!data.isActive) return null;

  const content = (
    <span>
      {data.title}
      {data.link && (
        <Link href={data.link} className="font-medium underline ml-2">
          {data.linkText || "Learn More"}
        </Link>
      )}
    </span>
  );

  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full"
      style={{ backgroundColor: data.backgroundColor || "#2563eb" }}
    >
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center text-white text-sm font-medium">
        {content}
      </div>
    </motion.div>
  );
}
