// lib/db.ts
// Lightweight file-based CMS storage (plain JSON file on disk).
// Replaces Sanity as the content backend for the blog. No native
// dependencies required, so it installs and builds anywhere Node runs.
//
// NOTE: this relies on a writable, persistent filesystem. It works well
// for a self-hosted Node server (e.g. `next start` on a VM/droplet/container
// with a persistent volume). It will NOT persist data on ephemeral
// serverless platforms (e.g. Vercel functions), since their filesystem is
// reset between deployments/invocations. If deploying there, point
// DATA_DIR (below) at a mounted persistent volume, or swap this file for
// a hosted database.

import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

const DATA_DIR = process.env.CMS_DATA_DIR || path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "posts.json");

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  mainImage: string;
  category: string;
  authorName: string;
  authorImage: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

function ensureStore(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ posts: [] }, null, 2));
  }
}

function readStore(): { posts: Post[] } {
  ensureStore();
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.posts)) return { posts: [] };
    return parsed;
  } catch {
    return { posts: [] };
  }
}

function writeStore(data: { posts: Post[] }): void {
  ensureStore();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

export function getPublishedPosts(limit = 6): Post[] {
  const { posts } = readStore();
  const now = new Date().toISOString();
  return posts
    .filter((p) => p.publishedAt && p.publishedAt <= now)
    .sort((a, b) => (b.publishedAt! > a.publishedAt! ? 1 : -1))
    .slice(0, limit);
}

export function getAllPosts(): Post[] {
  const { posts } = readStore();
  return [...posts].sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | undefined {
  return readStore().posts.find((p) => p.slug === slug);
}

export function getPostById(id: string): Post | undefined {
  return readStore().posts.find((p) => p.id === id);
}

export function createPost(input: {
  title: string;
  slug: string;
  excerpt?: string;
  body?: string;
  mainImage?: string;
  category?: string;
  authorName?: string;
  authorImage?: string;
  publishedAt?: string | null;
}): Post {
  const now = new Date().toISOString();
  const post: Post = {
    id: uuidv4(),
    title: input.title,
    slug: input.slug,
    excerpt: input.excerpt ?? "",
    body: input.body ?? "",
    mainImage: input.mainImage ?? "",
    category: input.category ?? "",
    authorName: input.authorName ?? "",
    authorImage: input.authorImage ?? "",
    publishedAt: input.publishedAt ?? null,
    createdAt: now,
    updatedAt: now,
  };

  const store = readStore();
  store.posts.push(post);
  writeStore(store);
  return post;
}

export function updatePost(
  id: string,
  input: Partial<{
    title: string;
    slug: string;
    excerpt: string;
    body: string;
    mainImage: string;
    category: string;
    authorName: string;
    authorImage: string;
    publishedAt: string | null;
  }>
): Post | undefined {
  const store = readStore();
  const idx = store.posts.findIndex((p) => p.id === id);
  if (idx === -1) return undefined;

  store.posts[idx] = {
    ...store.posts[idx],
    ...input,
    updatedAt: new Date().toISOString(),
  };
  writeStore(store);
  return store.posts[idx];
}

export function deletePost(id: string): void {
  const store = readStore();
  store.posts = store.posts.filter((p) => p.id !== id);
  writeStore(store);
}
