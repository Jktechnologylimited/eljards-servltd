import { notFound } from "next/navigation";
import { getPostById } from "@/lib/db";
import PostForm from "../../PostForm";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = getPostById(id);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-6">Edit Post</h1>
      <PostForm
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          body: post.body,
          mainImage: post.mainImage,
          category: post.category,
          authorName: post.authorName,
          authorImage: post.authorImage,
          publishedAt: post.publishedAt,
        }}
      />
    </div>
  );
}
