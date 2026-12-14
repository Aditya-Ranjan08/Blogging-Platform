import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { LuArrowLeft, LuBookOpen, LuClock3, LuFeather, LuSparkles } from "react-icons/lu";

function Detail() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const returnTo = location.state?.fromDashboard ? "/dashboard?view=my-blogs" : "/blogs";
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const fetchBlog = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await axios.get(`https://blogging-platform-backend-68er.onrender.com/api/blogs/single-blog/${id}`, {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        });
        if (!cancelled) setBlog(data);
      } catch (requestError) {
        console.log(requestError);
        if (!cancelled) setError(requestError.response?.data?.message || "This story could not be loaded right now.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchBlog();
    return () => { cancelled = true; };
  }, [id]);

  const paragraphs = useMemo(() => {
    if (!blog?.about) return [];
    return blog.about
      .replace(/\r\n/g, "\n")
      .trim()
      .split(/\n\s*\n/)
      .map((block) => block.trim())
      .filter(Boolean)
      .flatMap((block) => {
        if (block.startsWith("## ")) return [block];
        if (/^Cover (photo|photograph|painting|sculpture):/i.test(block)) return [block];
        const sentences = block.split(/(?<=[.!?])\s+/).filter(Boolean);
        if (sentences.length < 5) return [block];
        const readableParagraphs = [];
        for (let index = 0; index < sentences.length; index += 3) {
          readableParagraphs.push(sentences.slice(index, index + 3).join(" "));
        }
        return readableParagraphs;
      });
  }, [blog?.about]);
  const wordCount = blog?.about?.trim() ? blog.about.trim().split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  if (loading) return <main className="detail-state"><span className="detail-loader" />Opening your story…</main>;
  if (error || !blog) return <main className="detail-state detail-state-error"><span><LuBookOpen size={24} /></span><h1>Story not available</h1><p>{error || "This story may have been moved."}</p><Link to={returnTo}><LuArrowLeft size={15} /> {location.state?.fromDashboard ? "Back to My Blogs" : "Browse all stories"}</Link></main>;

  return (
    <main className="detail-page">
      <section className="detail-article-shell">
        <button type="button" onClick={() => navigate(returnTo)} className="detail-back-link"><LuArrowLeft size={15} /> {location.state?.fromDashboard ? "Back to My Blogs" : "Back to stories"}</button>
        <header className="detail-header"><span className="detail-category"><LuSparkles size={13} /> {blog.category}</span><h1>{blog.title}</h1><div className="detail-byline"><span className="detail-author-avatar">{blog.adminPhoto ? <img src={blog.adminPhoto} alt={blog.adminName || "Story author"} /> : <LuFeather size={18} />}</span><span className="detail-author-copy"><small>WRITTEN BY</small><strong>{blog.adminName || "CilliBlog creator"}</strong></span><span className="detail-byline-divider" /><span className="detail-read-time"><LuClock3 size={15} /> {readTime} min read</span></div></header>

        {blog.blogImage?.url && <figure className="detail-cover"><img src={blog.blogImage.url} alt={blog.title} /><figcaption>{blog.title} <span>·</span> A story from the CilliBlog community</figcaption></figure>}

        <div className="detail-reading-layout"><article className="detail-article-body">{paragraphs.map((paragraph, index) => paragraph.startsWith("## ") ? <h2 className="detail-section-heading" key={`${index}-${paragraph.slice(3, 18)}`}>{paragraph.slice(3)}</h2> : <p className={/^Cover (photo|photograph|painting|sculpture):/i.test(paragraph) ? "detail-photo-credit" : index === 0 ? "detail-lead" : ""} key={`${index}-${paragraph.slice(0, 18)}`}>{paragraph}</p>)}<div className="detail-article-signoff"><span><LuFeather size={16} /></span><p>Thanks for spending a little time with this story.</p></div></article><aside className="detail-reading-aside"><div className="detail-aside-card"><span><LuSparkles size={15} /> A THOUGHT TO CARRY</span><p>{blog.category === "Sports" ? "Patience is not standing still. It is paying attention until the right moment arrives." : blog.category === "Coding" ? "A small project finished and shared can teach more than a perfect plan that never ships." : blog.category === "Business" ? "Make your attention a little more intentional, and steady progress has room to grow." : "The best stories leave us with one small idea to notice in our own lives."}</p><i>— CilliBlog</i></div><div className="detail-aside-note"><LuBookOpen size={17} /><span>Enjoyed this read?<br /><strong>There is more to explore.</strong></span></div></aside></div>
      </section>

    </main>
  );
}

export default Detail;
