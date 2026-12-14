import React from "react";
import { Link } from "react-router-dom";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { LuArrowRight, LuTrendingUp } from "react-icons/lu";
import { useAuth } from "../context/AuthProvider";

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1100 }, items: 3 },
  tablet: { breakpoint: { max: 1100, min: 640 }, items: 2 },
  mobile: { breakpoint: { max: 640, min: 0 }, items: 1 },
};

function Trending() {
  const { blogs } = useAuth();
  const trendingBlogs = blogs?.slice(0, 6) || [];

  return (
    <section id="latest-stories" className="site-section site-trending-section">
      <div className="site-section-heading"><div><span className="site-kicker site-kicker-dark"><LuTrendingUp size={14} /> THE READING LIST</span><h2>Stories to get lost in.</h2><p>Fresh ideas and good reads, picked from across our community.</p></div><Link to="/blogs" className="site-text-link">All stories <LuArrowRight size={15} /></Link></div>
      {trendingBlogs.length ? (
        <Carousel responsive={responsive} arrows={true} swipeable draggable showDots={false} infinite={trendingBlogs.length > 3} keyBoardControl={true} containerClass="site-carousel" itemClass="site-carousel-item" partialVisible={false}>
          {trendingBlogs.map((blog, index) => (
            <Link to={`/blog/${blog._id}`} className="site-story-card" key={blog._id}>
              <div className="site-story-image">{blog.blogImage?.url && <img src={blog.blogImage.url} alt={blog.title} />}<span className="site-story-number">0{index + 1}</span><span className="site-story-category">{blog.category}</span></div>
              <div className="site-story-copy"><h3>{blog.title}</h3><p>{blog.about}</p><div className="site-story-author">{blog.adminPhoto ? <img src={blog.adminPhoto} alt="" /> : <span>{blog.adminName?.[0] || "C"}</span>}<span>By {blog.adminName || "CilliBlog creator"}</span><LuArrowRight size={14} /></div></div>
            </Link>
          ))}
        </Carousel>
      ) : (
        <div className="site-no-stories">{blogs === undefined ? "Finding something good to read…" : "New stories are on their way. Check back soon."}</div>
      )}
    </section>
  );
}

export default Trending;
