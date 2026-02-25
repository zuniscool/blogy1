import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/mdx-components";
import { getAllPostSlugs, getPostBySlug } from "@/lib/posts";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || post.draft) {
    return {
      title: "Post not found",
    };
  }

  return {
    title: `${post.title} | blogy1`,
    description: post.description,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || post.draft) {
    notFound();
  }

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
  });

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-14 text-zinc-900 sm:px-10">
      <div className="mx-auto w-full max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-zinc-500 underline-offset-4 hover:underline"
        >
          ← 글 목록으로
        </Link>

        <article className="mt-6 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
          <header className="border-b border-zinc-200 pb-6">
            <p className="text-sm text-zinc-500">{post.date}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              {post.title}
            </h1>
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
          </header>

          <div className="mdx-content mt-6">{content}</div>
        </article>
      </div>
    </main>
  );
}
