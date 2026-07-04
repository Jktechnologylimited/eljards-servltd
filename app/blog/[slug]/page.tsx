import Image from "next/image";
import { notFound } from "next/navigation";
import MarkdownContent from "@/components/MarkdownContent";
import { getPostBySlug } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SinglePostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.publishedAt) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      {post.mainImage && (
        <Image
          src={post.mainImage}
          alt={post.title || "Post image"}
          width={800}
          height={400}
          className="rounded-lg w-full mb-8 object-cover"
        />
      )}

      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

      <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
        {post.authorImage && (
          <Image
            src={post.authorImage}
            alt={post.authorName || "Author"}
            width={40}
            height={40}
            className="rounded-full"
          />
        )}

        {post.authorName && <span>{post.authorName}</span>}

        {post.category && (
          <>
            <span>•</span>
            <span>{post.category}</span>
          </>
        )}

        {post.publishedAt && (
          <>
            <span>•</span>
            <time>{new Date(post.publishedAt).toDateString()}</time>
          </>
        )}
      </div>

      <div className="prose prose-lg">
        <MarkdownContent value={post.body} />
      </div>
    </article>
  );
}
