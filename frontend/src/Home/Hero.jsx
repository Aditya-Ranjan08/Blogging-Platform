import React from "react";
import { Link } from "react-router-dom";
import { LuArrowDown, LuArrowRight, LuFeather, LuSparkles } from "react-icons/lu";
import { useAuth } from "../context/AuthProvider";

function Hero() {
  const { blogs } = useAuth();
  const featured = blogs?.slice(0, 4) || [];
  const lead = featured[0];
  const sideStories = featured.slice(1, 4);

  return (
    <section className="site-hero-wrap">
      <div className="site-hero container mx-auto">
        <div className="site-hero-heading">
          <span className="site-kicker"><LuSparkles size={14} /> IDEAS WORTH SHARING</span>
          <h1>A home for <em>curious</em><br className="site-hero-break" /> minds & good stories.</h1>
          <p>Thoughtful reads, fresh perspectives, and stories from people who see the world a little differently.</p>
          <div className="site-hero-actions"><Link to="/blogs" className="site-button-primary">Explore all stories <LuArrowRight size={16} /></Link><a href="#latest-stories" className="site-button-quiet">Scroll to explore <LuArrowDown size={15} /></a></div>
          <div className="site-hero-signature"><span className="site-signature-icon"><LuFeather size={15} /></span><span>Read a little. Feel a lot.</span><i /></div>
        </div>

        <div className="site-featured-layout">
          {lead ? (
            <Link to={`/blog/${lead._id}`} className="site-featured-main">
              {lead.blogImage?.url && <img src={lead.blogImage.url} alt={lead.title} />}
              <span className="site-featured-shade" />
              <span className="site-featured-label">EDITOR’S PICK <LuSparkles size={12} /></span>
              <span className="site-featured-copy"><span>{lead.category}</span><strong>{lead.title}</strong><small>By {lead.adminName || "CilliBlog creator"} <LuArrowRight size={14} /></small></span>
            </Link>
          ) : (
            <div className="site-featured-main site-featured-empty"><span><LuFeather size={25} /></span><strong>{blogs === undefined ? "Gathering the latest stories…" : "Your next favorite story is on its way."}</strong></div>
          )}
          <div className="site-featured-side">
            {sideStories.length ? sideStories.map((blog, index) => (
              <Link to={`/blog/${blog._id}`} className="site-featured-small" key={blog._id}>
                <span className="site-small-index">0{index + 2}</span>
                {blog.blogImage?.url && <img src={blog.blogImage.url} alt="" />}
                <span className="site-small-shade" />
                <span className="site-small-copy"><small>{blog.category}</small><strong>{blog.title}</strong></span>
              </Link>
            )) : blogs?.length === 0 ? <div className="site-featured-small-empty">Stories from our creators will appear here.</div> : null}
          </div>
        </div>
        <div className="site-hero-bottomline"><span>GOOD STORIES, GOOD COMPANY</span><span>01 <i /> 04</span></div>
      </div>
    </section>
  );
}

export default Hero;
