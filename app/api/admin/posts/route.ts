import { NextRequest, NextResponse } from "next/server";
import { getAllPosts, createPost, getPostBySlug } from "@/lib/db";

export async function GET() {
  const posts = getAllPosts();
  return NextResponse.json({ posts });
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      title,
      slug,
      excerpt,
      body: content,
      mainImage,
      category,
      authorName,
      authorImage,
      publishedAt,
    } = body;

    if (!title || typeof title !== "string") {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    let finalSlug = slug && typeof slug === "string" && slug.trim() ? slugify(slug) : slugify(title);
    if (!finalSlug) {
      return NextResponse.json({ error: "Could not derive a valid slug" }, { status: 400 });
    }

    // Ensure slug uniqueness
    let candidate = finalSlug;
    let suffix = 1;
    while (getPostBySlug(candidate)) {
      candidate = `${finalSlug}-${suffix++}`;
    }

    const post = createPost({
      title,
      slug: candidate,
      excerpt,
      body: content,
      mainImage,
      category,
      authorName,
      authorImage,
      publishedAt: publishedAt ?? null,
    });

    return NextResponse.json({ post }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
