import fs from "fs";
import path from "path";
import matter from "gray-matter";

const dir = (kind: string) => path.join(process.cwd(), "content", kind);
export const listDocs = (kind: string) =>
  fs.readdirSync(dir(kind)).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, ""));
export const getDoc = (kind: string, slug: string) => {
  const r = matter(fs.readFileSync(path.join(dir(kind), slug + ".md"), "utf8"));
  return { data: r.data, content: r.content };
};
