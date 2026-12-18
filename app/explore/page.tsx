import { Suspense } from "react";
import { db } from "@/app/src/db/drizzle";
import { blogs } from "@/app/src/db/schema";
import Link from "next/link";
import BlogForm from "@/components/components/blogForm";

<Suspense fallback={<BlogListSkeleton />}>  
    <BlogList />
</Suspense>

export default async function BlogList() {
  let posts: (typeof blogs.$inferSelect)[] = [];

  try {
    posts = await db.select().from(blogs);
  } catch (e) {
    const error = e instanceof Error ? e.message : "Failed to load blogs";
    return (
      <p style={{ marginLeft: "9%" }}>Failed to load blogs: {error}</p>
    );
  }

  if (posts.length === 0) {
    return <p style={{ marginLeft: "9%" }}>No blogs yet.</p>;
  }

  return (
    <div>

    
      <BlogForm/>
    <div style={{ display: "flex", marginLeft: "9%" }}>

      {posts.map((post) => (
  <div className="card" key={post.id}>
    <div>
      <img className="img" src="/images/1.jpg" alt="AI" />

      <Link
        href={`/home/${post.id}`}
        style={{
          textDecoration: "none",
          color: "black",
        }}
      >
        <h2 className="head">{post.title}</h2>
      </Link>

      <p className="para">
        {post.description.slice(0, 200)}
      </p>
    </div>
  </div>
  
))}

    
    </div>
    </div>
  );
}

 function BlogListSkeleton() {
  return (
    <div
      style={{ display: "flex", marginLeft: "9%" }}
      aria-hidden="true"
    >
      {[0, 1, 2].map((index) => (
        <div className="card" key={index}>
          <div>
            <div
              style={{
                height: "25vh",
                width: "20vw",
                background: "#e5e7eb",
                borderRadius: 10,
              }}
            />
            <div
              style={{
                height: 24,
                width: "70%",
                background: "#e5e7eb",
                borderRadius: 6,
                margin: "10px 0",
              }}
            />
            <div
              style={{
                height: 14,
                width: "90%",
                background: "#e5e7eb",
                borderRadius: 6,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
