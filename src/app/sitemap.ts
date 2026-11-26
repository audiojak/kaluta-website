import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Every indexable page, as the address Google should index: https, no
// www, no trailing slash. Add a page here when you add its route.
const PAGES = [
  "/",
  "/features",
  "/compare/mailstrom",
  "/compare/superhuman",
  "/compare/gmail",
  "/compare/apple-mail",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
  }));
}
