import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  tags: string[];
  draft: boolean;
};

export type Post = PostMeta & {
  content: string;
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

type PostFrontmatter = {
  title?: unknown;
  date?: unknown;
  description?: unknown;
  tags?: unknown;
  draft?: unknown;
};

function assertString(value: unknown, field: string, fileName: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${fileName}: "${field}" frontmatter must be a string.`);
  }

  return value.trim();
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parsePostFile(fileName: string, raw: string): Post {
  const slug = fileName.replace(/\.mdx$/, "");
  const { data, content } = matter(raw);
  const frontmatter = data as PostFrontmatter;

  const title = assertString(frontmatter.title, "title", fileName);
  const date = assertString(frontmatter.date, "date", fileName);
  const description =
    typeof frontmatter.description === "string"
      ? frontmatter.description.trim()
      : undefined;

  return {
    slug,
    title,
    date,
    description,
    tags: toStringArray(frontmatter.tags),
    draft: Boolean(frontmatter.draft),
    content,
  };
}

function sortByDateDesc<T extends { date: string }>(posts: T[]): T[] {
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getAllPosts(options?: { includeDrafts?: boolean }) {
  const includeDrafts = options?.includeDrafts ?? false;

  await fs.mkdir(POSTS_DIR, { recursive: true });
  const files = await fs.readdir(POSTS_DIR);
  const mdxFiles = files.filter((file) => file.endsWith(".mdx"));

  const posts = await Promise.all(
    mdxFiles.map(async (fileName) => {
      const filePath = path.join(POSTS_DIR, fileName);
      const raw = await fs.readFile(filePath, "utf8");
      return parsePostFile(fileName, raw);
    }),
  );

  const visiblePosts = includeDrafts ? posts : posts.filter((post) => !post.draft);

  return sortByDateDesc(
    visiblePosts.map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      description: post.description,
      tags: post.tags,
      draft: post.draft,
    })),
  );
}

export async function getPostBySlug(slug: string) {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);

  try {
    const raw = await fs.readFile(filePath, "utf8");
    return parsePostFile(`${slug}.mdx`, raw);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }

    throw error;
  }
}

export async function getAllPostSlugs() {
  const posts = await getAllPosts();
  return posts.map((post) => post.slug);
}
