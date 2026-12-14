import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { LuArrowUpRight, LuFeather, LuFileText, LuPencil, LuTrash2 } from "react-icons/lu";

function MyBlogs() {
  const navigateTo = useNavigate();
  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const { data } = await axios.get("https://blogging-platform-backend-68er.onrender.com/api/blogs/my-blog", { withCredentials: true });
        setMyBlogs(data);
      } catch (error) {
        console.log(error);
        toast.error(error.response?.data?.message || "Could not load your stories");
      } finally {
        setLoading(false);
      }
    };
    fetchMyBlogs();
  }, []);

  const handleDelete = async (id) => {
    try {
      const { data } = await axios.delete(`https://blogging-platform-backend-68er.onrender.com/api/blogs/delete/${id}`, { withCredentials: true });
      toast.success(data.message || "Blog deleted successfully");
      navigateTo("/");
      setMyBlogs((value) => value.filter((blog) => blog._id !== id));
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete blog");
    }
  };

  if (loading) return <div className="dashboard-loading"><span className="dashboard-loader" />Loading your stories…</div>;

  return (
    <section className="dashboard-section">
      <div className="dashboard-section-top"><div><h2>Published stories</h2><p>{myBlogs.length} {myBlogs.length === 1 ? "story" : "stories"} in your collection</p></div><span className="dashboard-count"><LuFileText size={15} /> {myBlogs.length}</span></div>
      {myBlogs.length > 0 ? (
        <div className="dashboard-blog-grid">
          {myBlogs.map((blog) => (
            <article className="dashboard-blog-card" key={blog._id}>
              <Link to={`/blog/${blog._id}`} className="dashboard-blog-image-link" aria-label={`Read ${blog.title}`}>
                {blog?.blogImage?.url ? <img className="dashboard-blog-image" src={blog.blogImage.url} alt={blog.title} /> : <div className="dashboard-blog-image dashboard-blog-placeholder"><LuFileText size={28} /></div>}
                <span className="dashboard-blog-category">{blog.category}</span><span className="dashboard-blog-open"><LuArrowUpRight size={17} /></span>
              </Link>
              <div className="dashboard-blog-card-body">
                <h3>{blog.title}</h3>
                <p>{blog.about || "Your story is ready to be discovered."}</p>
                <div className="dashboard-blog-actions">
                  <Link to={`/blog/update/${blog._id}`}><LuPencil size={14} /> Edit story</Link>
                  <button type="button" onClick={() => handleDelete(blog._id)}><LuTrash2 size={14} /> Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="dashboard-empty"><span><LuFeather size={25} /></span><h3>Your first story is waiting.</h3><p>Turn that idea you have been carrying into something the world can read.</p></div>
      )}
    </section>
  );
}

export default MyBlogs;
