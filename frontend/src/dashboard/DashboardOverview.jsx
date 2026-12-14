import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { LuArrowRight, LuArrowUpRight, LuBookOpen, LuFilePlus2, LuLayers3, LuSparkles } from "react-icons/lu";

function DashboardOverview({ user, setComponent }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get("https://blogging-platform-backend-68er.onrender.com/api/blogs/my-blog", { withCredentials: true });
        setBlogs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log(error);
        toast.error(error.response?.data?.message || "Could not load your overview");
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const categories = new Set(blogs.map((blog) => blog.category).filter(Boolean)).size;
  const recentBlogs = blogs.slice(0, 3);

  return (
    <section className="dashboard-overview">
      <div className="dashboard-welcome-card">
        <div className="dashboard-welcome-copy"><span><LuSparkles size={14} /> YOUR NEXT CHAPTER</span><h2>Every great blog starts<br />with a thought.</h2><p>Keep sharing what you know, what you love, and what you are learning.</p><button type="button" onClick={() => setComponent("Create Blog")}><LuFilePlus2 size={16} /> Write a story <LuArrowRight size={15} /></button></div>
        <div className="dashboard-welcome-art" aria-hidden="true"><div className="dashboard-welcome-sun" /><div className="dashboard-welcome-book"><span /><span /><span /></div><div className="dashboard-welcome-leaf">✳</div></div>
      </div>

      <div className="dashboard-stats-grid">
        <article className="dashboard-stat-card"><span className="dashboard-stat-icon"><LuBookOpen size={18} /></span><div><small>PUBLISHED STORIES</small><strong>{loading ? "—" : blogs.length}</strong><p>Your ideas out in the world</p></div><span className="dashboard-stat-mark">01</span></article>
        <article className="dashboard-stat-card"><span className="dashboard-stat-icon dashboard-stat-icon-gold"><LuLayers3 size={18} /></span><div><small>CATEGORIES</small><strong>{loading ? "—" : categories}</strong><p>Topics you have explored</p></div><span className="dashboard-stat-mark">02</span></article>
        <article className="dashboard-stat-card dashboard-stat-action" role="button" tabIndex={0} onClick={() => setComponent("My Blogs")} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setComponent("My Blogs"); }}><span className="dashboard-stat-icon dashboard-stat-icon-peach"><LuArrowUpRight size={18} /></span><div><small>YOUR LIBRARY</small><strong>View stories</strong><p>Manage and edit your posts</p></div><LuArrowRight className="dashboard-stat-arrow" size={17} /></article>
      </div>

      <div className="dashboard-overview-section-head"><div><span>THE LATEST FROM YOU</span><h2>Recent stories</h2></div><button type="button" onClick={() => setComponent("My Blogs")}>All stories <LuArrowRight size={14} /></button></div>
      {loading ? <div className="dashboard-loading"><span className="dashboard-loader" />Gathering your stories…</div> : recentBlogs.length ? (
        <div className="dashboard-recent-grid">{recentBlogs.map((blog) => <Link to={`/blog/${blog._id}`} key={blog._id} className="dashboard-recent-card"><div className="dashboard-recent-image">{blog.blogImage?.url ? <img src={blog.blogImage.url} alt={blog.title} /> : <LuBookOpen size={23} />}<span>{blog.category}</span></div><div className="dashboard-recent-copy"><h3>{blog.title}</h3><p>{blog.about}</p><span>Read story <LuArrowUpRight size={13} /></span></div></Link>)}</div>
      ) : (
        <div className="dashboard-overview-empty"><span><LuBookOpen size={20} /></span><div><strong>Your first story is waiting</strong><p>Start with a topic you enjoy. Your published posts will show up here.</p></div><button type="button" onClick={() => setComponent("Create Blog")}>Create a post <LuArrowRight size={14} /></button></div>
      )}
      <div className="dashboard-overview-note"><LuSparkles size={16} /><p>Good writing is simply clear thinking made visible. Keep showing up for your ideas.</p><span>{user?.name || "Your writing desk"}</span></div>
    </section>
  );
}

export default DashboardOverview;
