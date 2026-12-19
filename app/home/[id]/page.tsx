import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/app/src/db/drizzle";
import { blogs } from "@/app/src/db/schema";
 

export default function SingleBlog({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="singleBlog">
    <main className="blog-page">
      <Link href="/explore" className="blog-back">
        &larr; Back to all blogs
      </Link>
      <Suspense fallback={<BlogSkeleton />}>
        <BlogArticle params={params} />
      </Suspense>
    </main>
    </div>
  );
}

async function BlogArticle({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [blog] = await db.select().from(blogs).where(eq(blogs.id, Number(id)));

  if (!blog) notFound();

  return (
    <div className="singleBlog">
    <article className="blog-single">
      <div>
        <img className="image" src="/images/1.jpg" alt="AI" />
      </div>
      <h1 className="heading">{blog.title}</h1>
      <p>{blog.description}</p>
    </article>
    </div>
  );
}

function BlogSkeleton() {
  return (
    <article className="blog-single" aria-hidden="true">
      <div className="skeleton skeleton-image" />
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
    </article>
  );
 }
