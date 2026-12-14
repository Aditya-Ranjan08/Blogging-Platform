import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { LuImagePlus, LuPenLine } from "react-icons/lu";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [about, setAbout] = useState("");

  const [blogImage, setBlogImage] = useState("");
  const [blogImagePreview, setBlogImagePreview] = useState("");

  const changePhotoHandler = (e) => {
    console.log(e);
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setBlogImagePreview(reader.result);
      setBlogImage(file);
    };
  };

  const handleCreateBlog = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("about", about);

    formData.append("blogImage", blogImage);
    try {
      const { data } = await axios.post(
        "https://blogging-platform-backend-68er.onrender.com/api/blogs/create",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(data);
      toast.success(data.message || "User registered successfully");
      setTitle("");
      setCategory("");
      setAbout("");
      setBlogImage("");
      setBlogImagePreview("");
    } catch (error) {
      console.log(error);
      toast.error(error.message || "Please fill the required fields");
    }
  };
  return (
    <div>
      <div className="dashboard-composer-wrap">
        <div className="dashboard-composer-card">
          <div className="dashboard-composer-intro"><span><LuPenLine size={18} /></span><div><h2>Start with an idea</h2><p>Choose a category, add a cover, then tell your story.</p></div></div>
          <form onSubmit={handleCreateBlog} className="dashboard-composer-form">
            <div className="dashboard-composer-field">
              <label className="dashboard-composer-label" htmlFor="blog-category">Category</label>
              <select
                id="blog-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="dashboard-composer-input"
                required
              >
                <option value="">Select Category</option>
                <option value="Devotion">Devotion</option>
                <option value="Sports">Sports</option>
                <option value="Coding">Coding</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Business">Business</option>
              </select>
            </div>

            <div className="dashboard-composer-field">
              <label className="dashboard-composer-label" htmlFor="blog-title">Story title</label>
              <input
                id="blog-title"
                type="text"
                placeholder="Enter your blog title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="dashboard-composer-input"
                required
              />
            </div>

            <div className="dashboard-composer-field">
              <span className="dashboard-composer-label">Cover image</span>
              <div className="dashboard-cover-preview">
                {blogImagePreview ? <img src={blogImagePreview} alt="Selected blog cover" /> : <div><LuImagePlus size={26} /><span>Your cover image will appear here</span></div>}
              </div>
              <input
                id="blog-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={changePhotoHandler}
                className="dashboard-composer-input dashboard-file-picker"
                required
              />
            </div>

            <div className="dashboard-composer-field">
              <label className="dashboard-composer-label" htmlFor="blog-about">Your story</label>
              <textarea
                id="blog-about"
                rows="5"
                placeholder="Write something about your blog"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                className="dashboard-composer-input dashboard-composer-textarea"
                minLength={200}
                required
              />
            </div>

            <button
              type="submit"
              className="dashboard-composer-submit"
            >
              Post Blog
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateBlog;
