import { db } from "@/app/src/db/drizzle";
import { blogs } from "@/app/src/db/schema";
// import "./home.css";
import Link from "next/link";

export default async function BlogPage() {
  let posts: (typeof blogs.$inferSelect)[] = [];
  let error: string | null = null;

  try {
    posts = await db.select().from(blogs);
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load blogs";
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

return(
  <>
  <center>
  <h1>Artificial Intelligence:<i> Shaping Tomorrow's World </i></h1>
  </center>
  <div style={{display:"flex", marginLeft:"9%"}}>
      {posts.map((post)=>(
        <Link key={post.id} href={`/home/${post.id}`}>
          <div className="card">

        <div>
          <img className="img" src="/images/1.jpg" alt="AI" />
          <h2 className="head">{post.title}</h2>
          <p className="para">{post.description.slice(0,200)}</p>
        </div>

      </div>
           </Link>
      ))}

   {/* <img className="img" src="/images/1.jpg" alt="AI" />
    <h2>The Future of Artificial Intelligence</h2>
    <p>Discover how artificial intelligence is transforming our everyday lives, from smart assistants to advanced technologies. Explore its potential, benefits, challenges, and the endless possibilities it holds for the future.</p>
     */}

  </div>
 
  </>
)
}