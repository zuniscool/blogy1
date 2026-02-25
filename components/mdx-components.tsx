import Link from "next/link";
import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1
      className="mt-8 text-3xl font-semibold tracking-tight first:mt-0"
      {...props}
    />
  ),
  h2: (props) => (
    <h2 className="mt-10 text-2xl font-semibold tracking-tight" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-8 text-xl font-semibold tracking-tight" {...props} />
  ),
  p: (props) => <p className="mt-4 text-zinc-700" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6" {...props} />,
  ol: (props) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6" {...props} />
  ),
  li: (props) => <li className="text-zinc-700" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-6 border-l-4 border-zinc-300 pl-4 text-zinc-600 italic"
      {...props}
    />
  ),
  hr: (props) => <hr className="my-8 border-zinc-200" {...props} />,
  code: (props) => (
    <code
      className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm text-zinc-800"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="mt-6 overflow-x-auto rounded-xl bg-zinc-950 p-4 text-sm text-zinc-100"
      {...props}
    />
  ),
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} className="underline underline-offset-4" {...props} />
    ) : (
      <a
        href={href}
        className="underline underline-offset-4"
        target="_blank"
        rel="noreferrer"
        {...props}
      />
    ),
};
