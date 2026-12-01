import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, posts } from "@/lib/blog/posts";

// Every post is known at build time; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      images: [post.image?.src ?? "/img/hero-tasks-agent.png"],
    },
  };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const i = posts.indexOf(post);
  const newer = posts[i - 1];
  const older = posts[i + 1];

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <Link href="/blog" className="text-sm text-muted hover:text-foreground">
        ← Blog
      </Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance">
        {post.title}
      </h1>
      <time dateTime={post.date} className="mt-3 block font-mono text-sm text-accent">
        {formatDate(post.date)}
      </time>
      {post.image && (
        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-white shadow-xl shadow-black/10">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            priority
            className="w-full"
          />
        </div>
      )}
      <div className="mt-8 [&_a]:underline [&_a:hover]:text-foreground [&_code]:font-mono [&_code]:text-sm [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2:first-child]:mt-0 [&_kbd]:rounded [&_kbd]:border [&_kbd]:border-border [&_kbd]:px-1.5 [&_kbd]:font-mono [&_kbd]:text-sm [&_p]:mt-4 [&_p]:text-muted [&_p:first-child]:mt-0 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-muted">
        {post.body}
      </div>
      <p className="mt-10 text-muted">
        Everything Kaluta does today is on the{" "}
        <Link href="/features" className="underline hover:text-foreground">
          Features
        </Link>{" "}
        page.
      </p>
      <nav
        aria-label="More posts"
        className="mt-12 grid gap-6 border-t border-border pt-6 text-sm sm:grid-cols-2"
      >
        <div>
          {older && (
            <>
              <div className="text-muted">Earlier</div>
              <Link href={`/blog/${older.slug}`} className="font-medium hover:underline">
                {older.title}
              </Link>
            </>
          )}
        </div>
        <div className="sm:text-right">
          {newer && (
            <>
              <div className="text-muted">Later</div>
              <Link href={`/blog/${newer.slug}`} className="font-medium hover:underline">
                {newer.title}
              </Link>
            </>
          )}
        </div>
      </nav>
    </article>
  );
}
