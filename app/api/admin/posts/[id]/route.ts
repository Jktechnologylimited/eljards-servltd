import { NextRequest, NextResponse } from "next/server";
import { getPostById, updatePost, deletePost, getPostBySlug } from "@/lib/db";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = getPostById(id);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ post });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const existing = getPostById(id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  try {
    const body = await req.json();
    const update: Record<string, unknown> = {};

    if (typeof body.title === "string") update.title = body.title;
    if (typeof body.excerpt === "string") update.excerpt = body.excerpt;
    if (typeof body.body === "string") update.body = body.body;
    if (typeof body.mainImage === "string") update.mainImage = body.mainImage;
    if (typeof body.category === "string") update.category = body.category;
    if (typeof body.authorName === "string") update.authorName = body.authorName;
    if (typeof body.authorImage === "string") update.authorImage = body.authorImage;
    if (body.publishedAt === null || typeof body.publishedAt === "string") {
      update.publishedAt = body.publishedAt;
    }

    if (typeof body.slug === "string" && body.slug.trim()) {
      let candidate = slugify(body.slug);
      let suffix = 1;
      while (true) {
        const clash = getPostBySlug(candidate);
        if (!clash || clash.id === id) break;
        candidate = `${slugify(body.slug)}-${suffix++}`;
      }
      update.slug = candidate;
    }

    const post = updatePost(id, update);
    return NextResponse.json({ post });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const existing = getPostById(id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
  deletePost(id);
  return NextResponse.json({ ok: true });
}
