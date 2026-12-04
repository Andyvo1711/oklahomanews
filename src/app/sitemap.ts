import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";

const SITE = "https://www.oklahomanews.info";

function markdownFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return markdownFiles(full);
    return entry.name.endsWith(".md") ? [full] : [];
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = markdownFiles(path.join(process.cwd(), "content/articles")).map((file) => {
    const date = fs.readFileSync(file, "utf8").match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
    return {
      url: `${SITE}/article/${path.basename(file, ".md")}`,
      ...(date ? { lastModified: date } : {}),
    };
  });

  return [{ url: SITE }, ...articles];
}
