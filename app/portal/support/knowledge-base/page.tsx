"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, FileQuestion, Eye } from "lucide-react";
import { KNOWLEDGE_BASE_ARTICLES } from "@/lib/data/support-demo";

export default function KnowledgeBasePage() {
  const [query, setQuery] = useState("");
  const visible = KNOWLEDGE_BASE_ARTICLES.filter((a) =>
    a.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto">
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/portal/support" className="hover:text-brand-primary">Support</Link> / Knowledge Base
      </nav>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Knowledge Base</h1>
      <p className="text-gray-500 mb-6">Find answers to common questions and guides.</p>

      <div className="relative mb-6">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles..."
          className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {visible.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-10">No articles match your search.</p>
        ) : (
          visible.map((a) => (
            <div key={a.key} className="flex items-center justify-between gap-4 px-5 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50">
              <div className="flex items-start gap-3">
                <FileQuestion className="w-4 h-4 text-brand-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-medium text-brand-dark">{a.title}</p>
                  <p className="text-xs text-gray-500">{a.category}</p>
                </div>
              </div>
              <span className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0">
                <Eye className="w-3.5 h-3.5" /> {a.views}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
