import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 text-zinc-900 sm:px-10">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-10">
        <header className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-medium tracking-[0.14em] text-zinc-500 uppercase">
            File-based MDX Blog
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            blogy1
          </h1>
          <p className="mt-3 text-zinc-600">
            글은 <code>content/posts/*.mdx</code> 에 작성하고 Git으로 관리합니다.
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            새 글 파일 생성: <code>npm run new-post -- &quot;제목&quot;</code>
          </p>
        </header>

        <section className="space-y-4">
          {posts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-zinc-600">
              아직 게시된 글이 없습니다.
            </div>
          ) : (
            posts.map((post) => (
              <article
                key={post.slug}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-300"
              >
                <p className="text-sm text-zinc-500">{post.date}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  <Link
                    href={`/posts/${post.slug}`}
                    className="hover:text-zinc-600"
                  >
                    {post.title}
                  </Link>
                </h2>
                {post.description ? (
                  <p className="mt-3 text-zinc-600">{post.description}</p>
                ) : null}
                {post.tags.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                      >
                        #{tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
