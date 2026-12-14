import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { LuBookOpen, LuFeather, LuFilePlus2, LuGauge, LuHouse, LuLogOut, LuMenu, LuUserRound, LuX } from "react-icons/lu";
import { useAuth } from "../context/AuthProvider";

const items = [
  { label: "Overview", icon: LuGauge },
  { label: "My Blogs", icon: LuBookOpen },
  { label: "Create Blog", icon: LuFilePlus2 },
  { label: "My Profile", icon: LuUserRound },
];

function Sidebar({ component, setComponent }) {
  const { profile, setProfile, setIsAuthenticated } = useAuth();
  const navigateTo = useNavigate();
  const [show, setShow] = useState(false);
  const user = profile?.user || profile;

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to sign out?")) return;

    try {
      const { data } = await axios.get("https://blogging-platform-backend-68er.onrender.com/api/users/logout", { withCredentials: true });
      toast.success(data.message);
      localStorage.removeItem("jwt");
      delete axios.defaults.headers.common.Authorization;
      setIsAuthenticated(false);
      setProfile(undefined);
      navigateTo("/login");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to logout");
    }
  };

  const choosePage = (label) => {
    setComponent(label);
    setShow(false);
  };

  return (
    <>
      <button type="button" className="dashboard-menu-toggle" onClick={() => setShow(!show)} aria-label={show ? "Close menu" : "Open menu"}>
        {show ? <LuX size={21} /> : <LuMenu size={21} />}
      </button>
      {show && <button type="button" className="dashboard-scrim" onClick={() => setShow(false)} aria-label="Close navigation" />}
      <aside className={`dashboard-sidebar ${show ? "dashboard-sidebar-open" : ""}`}>
        <Link to="/" className="dashboard-brand"><span><LuFeather size={19} /></span>Cilli<span className="dashboard-brand-accent">Blog</span></Link>
        <div className="dashboard-workspace-label">CREATOR WORKSPACE</div>
        <div className="dashboard-nav-label">MENU</div>
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {items.map(({ label, icon: Icon }) => (
            <button type="button" key={label} onClick={() => choosePage(label)} className={`dashboard-nav-item ${component === label ? "dashboard-nav-active" : ""}`} aria-current={component === label ? "page" : undefined}>
              <Icon size={18} /><span>{label}</span>{component === label && <span className="dashboard-nav-indicator" />}
            </button>
          ))}
        </nav>
        <div className="dashboard-sidebar-bottom">
          <div className="dashboard-sidebar-user">
            <span className="dashboard-user-avatar">{user?.photo?.url ? <img src={user.photo.url} alt="" /> : user?.name?.[0] || "W"}</span>
            <span className="dashboard-user-copy"><strong>{user?.name || "Welcome, writer"}</strong><small>{user?.role === "admin" ? "Creator account" : "CilliBlog member"}</small></span>
          </div>
          <Link to="/" className="dashboard-side-link"><LuHouse size={17} /> Back to website</Link>
          <button type="button" onClick={handleLogout} className="dashboard-side-link dashboard-logout"><LuLogOut size={17} /> Sign out</button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
