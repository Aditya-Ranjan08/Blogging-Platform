import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuBookOpen, LuSearch, LuSparkles } from "react-icons/lu";
import { useAuth } from "../context/AuthProvider";

function Blogs() {
  const { blogs } = useAuth();
  const [activeCategory, setActiveCategory] = useState("All stories");
  const [search, setSearch] = useState("");
  const categories = useMemo(() => ["All stories", ...new Set((blogs || []).map((blog) => blog.category).filter(Boolean))], [blogs]);
  const filteredBlogs = useMemo(() => (blogs || []).filter((blog) => {
    const matchesCategory = activeCategory === "All stories" || blog.category === activeCategory;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${blog.title} ${blog.about} ${blog.category} ${blog.adminName}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }), [blogs, activeCategory, search]);

  return (
    <main className="stories-page">
      <section className="stories-hero"><div className="stories-hero-inner"><span className="stories-eyebrow"><LuSparkles size={15} /> THE CILLIBLOG JOURNAL</span><h1>Stories for your<br />curious <em>side.</em></h1><p>Good ideas travel. Find your next read among reflections, lessons, and perspectives from our community.</p><div className="stories-hero-count"><LuBookOpen size={17} /><span>{blogs === undefined ? "Gathering stories" : `${blogs.length} ${blogs.length === 1 ? "story" : "stories"} to explore`}</span></div><span className="stories-hero-orbit stories-hero-orbit-one" /><span className="stories-hero-orbit stories-hero-orbit-two" /><span className="stories-hero-star">✳</span></div></section>

      <section className="stories-library">
        <div className="stories-toolbar"><div className="stories-toolbar-heading"><span>THE LIBRARY</span><h2>Find something good.</h2><p>Read at your pace. Follow what makes you curious.</p></div><label className="stories-search"><LuSearch size={19} /><input type="search" placeholder="Search stories or topics" value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search stories" /></label></div>
        <div className="stories-category-list" aria-label="Filter by category">{categories.map((category) => <button type="button" key={category} onClick={() => setActiveCategory(category)} className={`stories-category-chip ${activeCategory === category ? "stories-category-active" : ""}`}>{category}</button>)}</div>

        {blogs === undefined ? <div className="stories-state"><span className="stories-loader" />Gathering stories for you…</div> : filteredBlogs.length ? <>
          <div className="stories-results-line"><span>{search || activeCategory !== "All stories" ? `${filteredBlogs.length} matching ${filteredBlogs.length === 1 ? "story" : "stories"}` : "LATEST STORIES"}</span><span>Thoughtfully shared by our community</span></div>
          <div className="stories-grid">{filteredBlogs.map((blog, index) => <Link to={`/blog/${blog._id}`} className="stories-card" key={blog._id}><div className="stories-card-image">{blog.blogImage?.url ? <img src={blog.blogImage.url} alt={blog.title} /> : <span className="stories-image-placeholder"><LuBookOpen size={28} /></span>}<span className="stories-card-index">{String(index + 1).padStart(2, "0")}</span><span className="stories-card-category">{blog.category}</span></div><div className="stories-card-content"><h3>{blog.title}</h3><p>{blog.about}</p><div className="stories-card-byline"><span className="stories-author-avatar">{blog.adminPhoto ? <img src={blog.adminPhoto} alt="" /> : blog.adminName?.[0] || "C"}</span><span>By <strong>{blog.adminName || "CilliBlog creator"}</strong></span><LuArrowRight size={16} /></div></div></Link>)}</div>
        </> : <div className="stories-empty"><span><LuSearch size={22} /></span><h3>No stories found</h3><p>Try another search or choose a different topic to explore.</p><button type="button" onClick={() => { setSearch(""); setActiveCategory("All stories"); }}>Clear filters</button></div>}
      </section>
    </main>
  );
}

export default Blogs;
