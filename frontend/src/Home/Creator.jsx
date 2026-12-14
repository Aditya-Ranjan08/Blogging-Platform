import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuFeather } from "react-icons/lu";

function Creator() {
  const [creators, setCreators] = useState([]);
  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const { data } = await axios.get("https://blogging-platform-backend-68er.onrender.com/api/users/admins", { withCredentials: true });
        setCreators(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log(error);
      }
    };
    fetchAdmins();
  }, []);

  if (!creators.length) return null;

  return (
    <section className="site-creators-section">
      <div className="site-section site-creators-inner">
        <div className="site-creators-heading"><div><span className="site-kicker"><LuFeather size={14} /> THE PEOPLE BEHIND THE PAGES</span><h2>Meet our storytellers.</h2><p>Ideas feel brighter when they are shared. Get to know the voices in our community.</p></div><Link to="/creators" className="site-button-outline">Meet all creators <LuArrowRight size={15} /></Link></div>
        <div className="site-creator-grid">{creators.slice(0, 4).map((creator, index) => <article className="site-creator-card" key={creator._id}><span className="site-creator-number">0{index + 1}</span><div className="site-creator-photo">{creator.photo?.url ? <img src={creator.photo.url} alt={creator.name} /> : <span>{creator.name?.[0] || "C"}</span>}</div><h3>{creator.name}</h3><p><LuFeather size={12} /> CilliBlog creator</p></article>)}</div>
      </div>
    </section>
  );
}

export default Creator;
