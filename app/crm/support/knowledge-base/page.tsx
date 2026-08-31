"use client";

import { useState } from "react";
import { Search, FileQuestion, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KNOWLEDGE_BASE_ARTICLES } from "@/lib/data/support-demo";

export default function StaffKnowledgeBasePage() {
  const [query, setQuery] = useState("");
  const visible = KNOWLEDGE_BASE_ARTICLES.filter((a) => a.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Knowledge Base</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> New Article
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Manage help articles customers see in the Support Center.</p>

      <div className="relative mb-6">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles..."
          className="w-full max-w-sm pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {visible.map((a) => (
          <div key={a.key} className="flex items-center justify-between gap-4 px-5 py-4 border-b border-gray-100 last:border-0">
            <div className="flex items-start gap-3">
              <FileQuestion className="w-4 h-4 text-brand-primary flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm font-medium text-brand-dark">{a.title}</p>
                <p className="text-xs text-gray-500">{a.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <span className="text-xs text-gray-400">{a.views} views</span>
              <button className="text-brand-primary text-xs font-semibold hover:underline">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
