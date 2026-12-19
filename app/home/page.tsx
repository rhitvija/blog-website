import Link from "next/link";

export default function Page() {
  return (
    <>
    <div className="frontPage">
    <nav className="navbar">
      <div className="nav">
        <h3 className="bloq">BLOQ</h3>
        <Link className="anchor" style={{color:"black", textDecoration:"none", marginLeft:"60px"}} href="/explore">Explore</Link> 
        {/* <a className="anchor" style={{color:"black", textDecoration:"none", marginLeft:"60px"}} href="/explore">Explore using a tag</a>  */}
        <Link className="anchor" style={{color:"black", textDecoration:"none"}} href="#">Bloq Studio</Link> 
        <Link className="anchor" style={{color:"black", textDecoration:"none"}} href="#">Enterprise</Link> 
        <Link className="link" href="/login">Log In</Link>
        <button className="get"><Link className="started" href="/signUp">Get Started</Link></button>
      </div>
    </nav>

      <center>
        <h1 className="createBlog">
          Create a blog <br/>worth sharing
        </h1>
        <p className="intro">Get a full suite intuitive design features and powerful marketing tools<br/>to create a unique blog that leaves a lasting impression.</p>
        <button className="button"><Link className="startBlog" href="/blogForm">Start Blogging</Link></button>
        <p className="note">Try if for free for an unlimited time and upgrade when you need.</p>
        <div>
        <img className="pic" src="/images/2.jpg" alt="" />
         

        </div>
        
      </center>
      </div>
       
    </>
  );
}

 