"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export interface PostFormValues {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  mainImage: string;
  category: string;
  authorName: string;
  authorImage: string;
  publishedAt: string | null;
}

export default function PostForm({ initial }: { initial?: PostFormValues }) {
  const router = useRouter();
  const isEdit = Boolean(initial?.id);

  const [values, setValues] = useState<PostFormValues>(
    initial ?? {
      title: "",
      slug: "",
      excerpt: "",
      body: "",
      mainImage: "",
      category: "",
      authorName: "",
      authorImage: "",
      publishedAt: null,
    }
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function update<K extends keyof PostFormValues>(key: K, value: PostFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function handleImageUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    field: "mainImage" | "authorImage"
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      update(field, data.path);
    } catch (err: any) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent, publish: boolean) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...values,
      publishedAt: publish ? values.publishedAt || new Date().toISOString() : values.publishedAt,
    };

    try {
      const res = await fetch(
        isEdit ? `/api/admin/posts/${initial!.id}` : "/api/admin/posts",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save post");
      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Failed to save post");
      setSaving(false);
    }
  }

  return (
    <form className="bg-white rounded-lg shadow-sm p-6 space-y-5 max-w-3xl">
      {error && (
        <p className="bg-red-50 text-red-700 text-sm rounded-md px-3 py-2">{error}</p>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
        <input
          type="text"
          value={values.title}
          onChange={(e) => update("title", e.target.value)}
          required
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Slug {isEdit ? "" : "(auto-generated from title if left blank)"}
        </label>
        <input
          type="text"
          value={values.slug}
          onChange={(e) => update("slug", e.target.value)}
          placeholder="my-post-title"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <input
          type="text"
          value={values.category}
          onChange={(e) => update("category", e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label>
        <textarea
          value={values.excerpt}
          onChange={(e) => update("excerpt", e.target.value)}
          rows={2}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Body (Markdown supported)
        </label>
        <textarea
          value={values.body}
          onChange={(e) => update("body", e.target.value)}
          rows={12}
          className="w-full border border-gray-300 rounded-md px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Main Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => handleImageUpload(e, "mainImage")}
          className="text-sm"
        />
        {values.mainImage && (
          <div className="mt-2">
            <Image
              src={values.mainImage}
              alt="Main image preview"
              width={200}
              height={120}
              className="rounded-md object-cover"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Author Name</label>
          <input
            type="text"
            value={values.authorName}
            onChange={(e) => update("authorName", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Author Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleImageUpload(e, "authorImage")}
            className="text-sm"
          />
          {values.authorImage && (
            <div className="mt-2">
              <Image
                src={values.authorImage}
                alt="Author preview"
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
            </div>
          )}
        </div>
      </div>

      {uploading && <p className="text-sm text-gray-500">Uploading image...</p>}

      <div className="flex gap-3 pt-4 border-t">
        <button
          type="button"
          onClick={(e) => handleSubmit(e, false)}
          disabled={saving}
          className="border border-blue-600 text-blue-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-50 transition-colors disabled:opacity-60"
        >
          Save Draft
        </button>
        <button
          type="button"
          onClick={(e) => handleSubmit(e, true)}
          disabled={saving}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-60"
        >
          {values.publishedAt ? "Update & Publish" : "Publish"}
        </button>
      </div>
    </form>
  );
}
