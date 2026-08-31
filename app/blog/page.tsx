import { getPublishedPosts } from "@/lib/db";
import BlogList from "./BlogList";

export const dynamic = "force-dynamic";

export default function BlogPage() {
  const posts = getPublishedPosts(50);
  return <BlogList posts={posts} />;
}
