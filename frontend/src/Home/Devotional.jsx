import React from "react";
import { Link } from "react-router-dom";
import { LuArrowUpRight, LuFlower2 } from "react-icons/lu";
import { useAuth } from "../context/AuthProvider";

function Devotional() {
  const { blogs } = useAuth();
  const devotionalBlogs = blogs?.filter((blog) => blog.category === "Devotion").slice(0, 3) || [];
  if (blogs !== undefined && devotionalBlogs.length === 0) return null;

  return (
    <section className="site-section site-reflection-section">
      <div className="site-reflection-heading"><span className="site-reflection-mark"><LuFlower2 size={21} /></span><div><span className="site-kicker site-kicker-dark">A MOMENT TO PAUSE</span><h2>Reflections for the soul.</h2><p>Gentle reminders, meaningful thoughts, and a little room to breathe.</p></div></div>
      {devotionalBlogs.length ? <div className="site-reflection-grid">{devotionalBlogs.map((blog) => <Link to={`/blog/${blog._id}`} className="site-reflection-card" key={blog._id}>{blog.blogImage?.url && <img src={blog.blogImage.url} alt="" />}<span className="site-reflection-shade" /><span className="site-reflection-copy"><small>REFLECTION</small><strong>{blog.title}</strong><span>Read this story <LuArrowUpRight size={14} /></span></span></Link>)}</div> : <div className="site-reflection-loading">Finding a moment of calm…</div>}
    </section>
  );
}

export default Devotional;
