"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import type { Post } from "@/lib/db";

export default function BlogList({ posts }: { posts: Post[] }) {
  if (!posts || posts.length === 0)
    return <p className="text-center text-gray-500 py-20">No posts yet. Stay tuned!</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-12"
      >
        Blog
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            {post.mainImage && (
              <Image
                src={post.mainImage}
                alt={post.title || "blog image"}
                width={400}
                height={250}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2 text-sm text-gray-500">
                <span>{post.category}</span>
                {post.publishedAt && (
                  <>
                    <span>•</span>
                    <time>
                      {new Intl.DateTimeFormat("en-GB", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      }).format(new Date(post.publishedAt))}
                    </time>
                  </>
                )}
              </div>
              <h2 className="text-xl font-bold mb-2">{post.title}</h2>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="text-blue-600 hover:underline font-medium"
              >
                Read More →
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
