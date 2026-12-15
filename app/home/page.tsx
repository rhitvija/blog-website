import { Suspense } from "react";
import { db } from "@/app/src/db/drizzle";
import { blogs } from "@/app/src/db/schema";
// import "./home.css";
import Link from "next/link";

export default function BlogPage() {
  return (
    <>
      <center>
        <h1>
          Artificial Intelligence:<i> Shaping Tomorrow's World </i>
        </h1>
      </center>
      <Suspense fallback={<BlogListSkeleton />}>
        <BlogList />
      </Suspense>
    </>
  );
}

async function BlogList() {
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

  //  updated code with design :

  // return (
  //     <main className="blog-page">
  //       <h1 className="blog-heading">All Blogs</h1>

  //       {posts.length === 0 ? (
  //         <p className="blog-empty">No blogs yet.</p>
  //       ) : (
  //         <div className="blog-grid">
  //           {posts.map((post) => (
  //             // <Link key={post.id} href={`/home/${post.id}`} className="blog-item">
  //               {/* {post.image && <img src={post.image} alt={post.title} className="blog-img" />} */}
  //               <h2>{post.title}</h2>
  //               <p>{post.description}</p>
  //             // </Link>
  //           ))}
  //         </div>
  //       )}
  //     </main>
  //   );

  return (
    <div style={{ display: "flex", marginLeft: "9%" }}>
      {posts.map((post) => (
        <Link key={post.id} href={`/home/${post.id}`}>
          <div className="card">
            <div>
              <img className="img" src="/images/1.jpg" alt="AI" />
              <h2 className="head">{post.title}</h2>
              <p className="para">{post.description.slice(0, 200)}</p>
            </div>
          </div>
        </Link>
      ))}

      {/* <img className="img" src="/images/1.jpg" alt="AI" />
    <h2>The Future of Artificial Intelligence</h2>
    <p>Discover how artificial intelligence is transforming our everyday lives, from smart assistants to advanced technologies. Explore its potential, benefits, challenges, and the endless possibilities it holds for the future.</p>
     */}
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
