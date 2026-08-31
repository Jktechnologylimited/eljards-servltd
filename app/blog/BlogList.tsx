"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import type { Post } from "@/lib/db";

const DEFAULT_CATEGORIES = ["All", "Solar Energy", "Business Growth", "Product Updates", "Company News"];

export default function BlogList({ posts }: { posts: Post[] }) {
  const categories = useMemo(() => {
    const fromPosts = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)));
    const merged = Array.from(new Set([...DEFAULT_CATEGORIES.slice(1), ...fromPosts]));
    return ["All", ...merged];
  }, [posts]);

  const [active, setActive] = useState("All");
  const visible = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-3">
          Resources &amp; Blog
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Insights, tips and updates on solar energy, business growth and industry
          trends.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              active === cat
                ? "bg-brand-primary text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-brand-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-center text-gray-500 py-16">
          No posts in this category yet. Check back soon!
        </p>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {visible.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  {post.mainImage ? (
                    <Image
                      src={post.mainImage}
                      alt={post.title || "blog image"}
                      width={400}
                      height={220}
                      className="w-full h-40 object-cover"
                    />
                  ) : (
                    <div className="w-full h-40 bg-brand-primary-light" />
                  )}
                  {post.category && (
                    <span className="absolute top-3 left-3 bg-brand-primary text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h2 className="text-base font-bold text-brand-dark mb-2 line-clamp-2">
                    {post.title}
                  </h2>
                  {post.publishedAt && (
                    <p className="text-xs text-gray-400 mb-3">
                      {new Intl.DateTimeFormat("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }).format(new Date(post.publishedAt))}
                    </p>
                  )}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm font-semibold text-brand-primary hover:underline"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
