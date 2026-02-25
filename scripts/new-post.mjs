import { promises as fs } from "node:fs";
import path from "node:path";

function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

async function main() {
  const title = process.argv.slice(2).join(" ").trim();

  if (!title) {
    console.error('Usage: npm run new-post -- "Post Title"');
    process.exit(1);
  }

  const slug = slugify(title);
  if (!slug) {
    console.error("Could not create a valid slug from the title.");
    process.exit(1);
  }

  const postsDir = path.join(process.cwd(), "content", "posts");
  const filePath = path.join(postsDir, `${slug}.mdx`);

  await fs.mkdir(postsDir, { recursive: true });

  try {
    await fs.access(filePath);
    console.error(`Post already exists: ${filePath}`);
    process.exit(1);
  } catch {
    // File does not exist; continue.
  }

  const date = new Date().toISOString().slice(0, 10);
  const template = `---
title: "${title}"
date: "${date}"
description: ""
tags:
  - draft
draft: true
---

# ${title}

여기에 본문을 작성하세요.
`;

  await fs.writeFile(filePath, template, "utf8");
  console.log(`Created ${path.relative(process.cwd(), filePath)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
