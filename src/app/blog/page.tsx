import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, posts } from "@/lib/blog/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "What is new in Kaluta: a post for each update, as features are added to the open-source Gmail client for your AI agents.",
  alternates: {
    canonical: "./",
    types: { "application/rss+xml": "/blog/feed.xml" },
  },
};

export default function Blog() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Blog</h1>
      <p className="mt-4 text-lg text-muted">
        What is new in Kaluta, as it is added. For everything the app does
        today, see{" "}
        <Link href="/features" className="underline hover:text-foreground">
          Features
        </Link>
        .
      </p>
      <ol className="mt-12 space-y-12">
        {posts.map((post) => (
          <li key={post.slug}>
            <article>
              <time dateTime={post.date} className="font-mono text-sm text-accent">
                {formatDate(post.date)}
              </time>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-muted">{post.summary}</p>
              <Link
                href={`/blog/${post.slug}`}
                aria-label={`Read: ${post.title}`}
                className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
              >
                Read the post →
              </Link>
            </article>
          </li>
        ))}
      </ol>
      <p className="mt-16 border-t border-border pt-6 text-sm text-muted">
        Follow along with the{" "}
        <a href="/blog/feed.xml" className="underline hover:text-foreground">
          RSS feed
        </a>
        .
      </p>
    </div>
  );
}
