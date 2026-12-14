import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuBookOpen, LuFeather, LuMail, LuSparkles, LuUsersRound } from "react-icons/lu";
import { useAuth } from "../context/AuthProvider";

function Creators() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { blogs } = useAuth();

  useEffect(() => {
    const fetchCreators = async () => {
      try {
        const { data } = await axios.get("https://blogging-platform-backend-68er.onrender.com/api/users/admins", { withCredentials: true });
        setCreators(Array.isArray(data) ? data : []);
      } catch (requestError) {
        console.log(requestError);
        setError("We could not load creators right now. Please try again soon.");
      } finally {
        setLoading(false);
      }
    };
    fetchCreators();
  }, []);

  const postCounts = useMemo(() => {
    const counts = new Map();
    (blogs || []).forEach((blog) => {
      const creatorId = blog.createdBy?._id || blog.createdBy;
      if (creatorId) counts.set(String(creatorId), (counts.get(String(creatorId)) || 0) + 1);
    });
    return counts;
  }, [blogs]);

  return (
    <main className="creators-page">
      <section className="creators-hero">
        <div className="creators-hero-inner">
          <span className="creators-eyebrow"><LuSparkles size={15} /> THE VOICES OF CILLIBLOG</span>
          <h1>Meet the minds<br />behind the <em>stories.</em></h1>
          <p>Every perspective adds a new color to the conversation. Get to know the curious people sharing theirs here.</p>
          <div className="creators-hero-meta"><span><LuUsersRound size={17} /> {loading ? "Discovering creators" : `${creators.length} ${creators.length === 1 ? "creator" : "creators"}`}</span><i /><span>Stories made personal</span></div>
          <span className="creators-orbit creators-orbit-one" /><span className="creators-orbit creators-orbit-two" /><span className="creators-hero-flower">✳</span>
        </div>
      </section>

      <section className="creators-directory">
        <div className="creators-directory-heading"><div><span>OUR COMMUNITY</span><h2>Say hello to our creators</h2></div><p>Readers today, storytellers always.</p></div>

        {loading ? <div className="creators-state"><span className="creators-spinner" />Finding the people behind the posts…</div> : error ? <div className="creators-state creators-state-error">{error}</div> : creators.length ? (
          <div className="creators-grid">
            {creators.map((creator, index) => {
              const storyCount = postCounts.get(String(creator._id)) || 0;
              return (
                <article className="creator-profile-card" key={creator._id}>
                  <div className="creator-card-cover"><span className="creator-card-index">{String(index + 1).padStart(2, "0")}</span><span className="creator-card-flower">✳</span><span className="creator-photo-frame">{creator.photo?.url ? <img src={creator.photo.url} alt={`${creator.name}'s profile`} /> : <span>{creator.name?.[0] || "C"}</span>}</span></div>
                  <div className="creator-profile-content"><span className="creator-role"><LuFeather size={13} /> CREATOR</span><h3>{creator.name}</h3><p className="creator-profile-bio">{creator.education ? `${creator.education} · ` : "Curious mind · "}Sharing ideas and stories with the CilliBlog community.</p><div className="creator-profile-footer"><span><LuBookOpen size={15} /> {storyCount} {storyCount === 1 ? "story" : "stories"}</span>{creator.email && <a href={`mailto:${creator.email}`} aria-label={`Email ${creator.name}`}><LuMail size={15} /> Say hello <LuArrowRight size={13} /></a>}</div></div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="creators-empty"><span><LuFeather size={25} /></span><h3>Our next storyteller could be you.</h3><p>Join the community and share the ideas you care about.</p><Link to="/register">Become a creator <LuArrowRight size={15} /></Link></div>
        )}
      </section>

      <section className="creators-invite"><div><span>HAVE A STORY TO TELL?</span><h2>There is room for your voice here.</h2><p>Turn your notes, lessons, and big ideas into something someone else can carry with them.</p></div><Link to="/register">Start writing <LuArrowRight size={16} /></Link></section>
    </main>
  );
}

export default Creators;
