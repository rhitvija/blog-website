import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/app/src/db/drizzle";
import { blogs } from "@/app/src/db/schema";
import "./id.css";

export default async function SingleBlog({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [blog] = await db.select().from(blogs).where(eq(blogs.id, Number(id)));

  if (!blog) notFound();

  return (
     
    <main className="blog-page">
      <article className="blog-single">
        <Link href="/home" className="blog-back">
          &larr; Back to all blogs
        </Link>
        {/* {blog.image && <img src={blog.image} alt={blog.title} className="blog-img" />} */}
        <div>
        <img className="image" src="/images/1.jpg" alt="AI" />
        </div>
        <h1 className="head">{blog.title}</h1>
        <p>{blog.description}</p>
      </article>
    </main>
     
  );
}