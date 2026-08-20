import Link from "next/link";

interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
}

// Function to map a tag name to a soft, readable pastel background and text color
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

export default async function Home() {
  const res = await fetch("https://dummyjson.com/posts");
  const data = await res.json();
  const posts: Post[] = data.posts || [];

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2">
        My Blog
      </h1>

      <p className="text-gray-600 mb-10">
        Thoughts, tutorials, and things I am learning.
      </p>

      <div className="space-y-6">
        {posts.map((post) => (
          <article
            key={post.id}
            className="border border-gray-200/60 rounded-xl p-6 hover:shadow-sm transition"
          >
            <h2 className="text-2xl font-semibold mb-2">
              <Link
                href={`/posts/${post.id}`}
                className="hover:underline"
              >
                {post.title}
              </Link>
            </h2>

            <div className="flex flex-wrap gap-2 mb-4">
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

            <p className="text-gray-600 line-clamp-2">
              {post.body}
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}