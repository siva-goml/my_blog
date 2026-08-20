import React from "react";
import Link from "next/link";

interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
}

function getTagStyles(tag: string) {
  const hash = tag.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const presets = [
    { bg: "bg-emerald-100 text-emerald-800", border: "border-emerald-200/50" },
    { bg: "bg-amber-100 text-amber-800", border: "border-amber-200/50" },
    { bg: "bg-blue-100 text-blue-800", border: "border-blue-200/50" },
    { bg: "bg-rose-100 text-rose-800", border: "border-rose-200/50" },
    { bg: "bg-indigo-100 text-indigo-800", border: "border-indigo-200/50" },
    { bg: "bg-teal-100 text-teal-800", border: "border-teal-200/50" },
  ];
  return presets[hash % presets.length];
}

export default async function PostPage({ params }: {
    params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  let post: Post | null = null;

  try {
    const res = await fetch(`https://dummyjson.com/posts/${slug}`);
    if (res.ok) {
      post = await res.json();
    }
  } catch (error) {
    console.error("Error fetching post:", error);
  }

  if (!post) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold">Post Not Found</h1>

        <Link
          href="/"
          className="text-blue-600 hover:underline mt-4 inline-block"
        >
          ← Back to Blog
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link
        href="/"
        className="text-blue-600 hover:underline"
      >
        ← Back to Blog
      </Link>

      <article className="mt-8">
        <h1 className="text-4xl font-bold mb-4">
          {post.title}
        </h1>

        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags?.map((tag) => {
            const styles = getTagStyles(tag);
            return (
              <span
                key={tag}
                className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles.bg} ${styles.border}`}
              >
                {tag}
              </span>
            );
          })}
        </div>

        <p className="text-lg leading-8 text-gray-700">
          {post.body}
        </p>
      </article>
    </main>
  );
}