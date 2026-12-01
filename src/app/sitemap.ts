import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog/posts";
import { SITE_URL } from "@/lib/site";

// Every indexable page, as the address Google should index: https, no
// www, no trailing slash. Add a page here when you add its route; blog
// posts are added from the list of posts.
const PAGES = [
  "/",
  "/features",
  "/blog",
  "/compare/mailstrom",
  "/compare/superhuman",
  "/compare/gmail",
  "/compare/apple-mail",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
  }));
  const blog = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.date,
  }));
  return [...pages, ...blog];
}
