import axios from "axios";
import React, { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { LuBookOpen, LuCheck, LuFeather, LuImagePlus, LuLightbulb, LuPenLine, LuSend, LuSparkles } from "react-icons/lu";

const MIN_STORY_LENGTH = 200;

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [about, setAbout] = useState("");
  const [blogImage, setBlogImage] = useState("");
  const [blogImagePreview, setBlogImagePreview] = useState("");
  const [isPublishing, setIsPublishing] = useState(false);

  const storyLength = about.trim().length;
  const wordCount = useMemo(() => about.trim() ? about.trim().split(/\s+/).length : 0, [about]);
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200));
  const storyReady = title.trim().length > 0 && category && Boolean(blogImage) && storyLength >= MIN_STORY_LENGTH;
  const storyProgress = Math.min(100, Math.round((storyLength / MIN_STORY_LENGTH) * 100));

  const changePhotoHandler = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    setBlogImage(file);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => setBlogImagePreview(reader.result);
  };

  const handleCreateBlog = async (event) => {
    event.preventDefault();
    setIsPublishing(true);
    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("category", category);
    formData.append("about", about.trim());
    formData.append("blogImage", blogImage);

    try {
      const { data } = await axios.post(
        "https://blogging-platform-backend-68er.onrender.com/api/blogs/create",
        formData,
        { withCredentials: true, headers: { "Content-Type": "multipart/form-data" } },
      );
      toast.success(data.message || "Your story is published!");
      setTitle("");
      setCategory("");
      setAbout("");
      setBlogImage("");
      setBlogImagePreview("");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.response?.data?.error || "Could not publish your story");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="writer-workspace">
      <section className="writer-welcome"><div className="writer-welcome-icon"><LuFeather size={20} /></div><div><span><LuSparkles size={13} /> YOUR WRITING DESK</span><h2>Make something worth reading.</h2><p>Start with what you know. Write like you are talking to one curious person.</p></div><div className="writer-welcome-decoration"><LuBookOpen size={38} /></div></section>

      <div className="writer-layout">
        <form onSubmit={handleCreateBlog} className="writer-editor">
          <div className="writer-editor-top"><div><span className="writer-editor-kicker">NEW STORY</span><h3>Let the words find their shape.</h3></div><span className="writer-draft-badge"><span /> {isPublishing ? "Publishing" : "Ready to write"}</span></div>

          <div className="writer-field"><label htmlFor="blog-category">Choose a topic</label><select id="blog-category" value={category} onChange={(event) => setCategory(event.target.value)} required><option value="">What is your story about?</option><option value="Devotion">Devotion</option><option value="Sports">Sports</option><option value="Coding">Coding</option><option value="Entertainment">Entertainment</option><option value="Business">Business</option></select><small>A topic helps the right readers find you.</small></div>

          <div className="writer-field"><label htmlFor="blog-title">Give it a title</label><input id="blog-title" type="text" placeholder="A title that makes someone curious…" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} required /><div className="writer-field-hint"><small>Clear, specific titles make a lovely first impression.</small><small>{title.length}/120</small></div></div>

          <div className="writer-field"><div className="writer-label-row"><label htmlFor="blog-image">Choose a cover image</label><small>JPG, PNG or WebP</small></div><label htmlFor="blog-image" className={`writer-upload ${blogImagePreview ? "writer-upload-has-image" : ""}`}>{blogImagePreview ? <><img src={blogImagePreview} alt="Preview of your blog cover" /><span className="writer-upload-overlay"><LuImagePlus size={17} /> Change cover</span></> : <span className="writer-upload-empty"><span><LuImagePlus size={21} /></span><strong>Drop a little art into your story</strong><small>Choose an image from your device</small><span className="writer-browse-button">Browse images</span></span>}</label><input id="blog-image" type="file" accept="image/jpeg,image/png,image/webp" onChange={changePhotoHandler} className="writer-file-input" /></div>

          <div className="writer-field"><div className="writer-label-row"><label htmlFor="blog-about">Write your story</label><span className={`writer-length ${storyLength >= MIN_STORY_LENGTH ? "writer-length-ready" : ""}`}>{storyLength}/{MIN_STORY_LENGTH} characters</span></div><textarea id="blog-about" rows="10" placeholder="Begin with a moment, a question, or an idea you cannot stop thinking about…" value={about} onChange={(event) => setAbout(event.target.value)} minLength={MIN_STORY_LENGTH} required /><div className="writer-progress-track"><span style={{ width: `${storyProgress}%` }} /></div><div className="writer-field-hint"><small>{storyLength >= MIN_STORY_LENGTH ? "Lovely. Your story is long enough to publish." : `${MIN_STORY_LENGTH - storyLength} more characters to meet the minimum.`}</small><small>{wordCount} words · about {readingMinutes} min read</small></div></div>

          <div className="writer-editor-bottom"><span><LuLightbulb size={16} /> A little honesty makes a story memorable.</span><button type="submit" disabled={!storyReady || isPublishing}><LuSend size={16} /> {isPublishing ? "Publishing…" : "Publish story"}</button></div>
        </form>

        <aside className="writer-preview-column">
          <div className="writer-preview-card"><div className="writer-preview-heading"><span>READER PREVIEW</span><LuBookOpen size={16} /></div><div className="writer-preview-image">{blogImagePreview ? <img src={blogImagePreview} alt="Story cover preview" /> : <span><LuImagePlus size={23} />Cover image preview</span>}</div><div className="writer-preview-content">{category && <span className="writer-preview-category">{category}</span>}<h3>{title || "Your story title will appear here"}</h3><div className="writer-preview-author"><span className="writer-preview-author-mark"><LuFeather size={14} /></span><span>Your creator profile <i>·</i> {readingMinutes} min read</span></div><p>{about || "As you write, readers will see a preview of your story here. A thoughtful opening invites them to stay awhile."}</p><span className="writer-preview-read">Read the story <LuSend size={12} /></span></div></div>
          <div className="writer-checklist"><h4><LuCheck size={16} /> A quick reader check</h4><p>Before you publish, make sure your post has:</p><ul><li className={title.trim() ? "writer-check-done" : ""}><span><LuCheck size={11} /></span>A clear, inviting title</li><li className={blogImage ? "writer-check-done" : ""}><span><LuCheck size={11} /></span>A cover that sets the mood</li><li className={storyLength >= MIN_STORY_LENGTH ? "writer-check-done" : ""}><span><LuCheck size={11} /></span>At least 200 characters</li></ul></div>
        </aside>
      </div>
    </div>
  );
}

export default CreateBlog;
