import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LuArrowRight, LuFeather, LuMenu, LuX } from "react-icons/lu";
import { useAuth } from "../context/AuthProvider";
import axios from "axios";
import toast from "react-hot-toast";

const links = [
  { to: "/", label: "Home" },
  { to: "/blogs", label: "Stories" },
  { to: "/creators", label: "Creators" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [show, setShow] = useState(false);
  const { profile, isAuthenticated, isAuthLoading, setIsAuthenticated, setProfile } = useAuth();
  const navigateTo = useNavigate();
  const user = profile?.user || profile;

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to sign out?")) return;

    try {
      const { data } = await axios.get("https://blogging-platform-backend-68er.onrender.com/api/users/logout", { withCredentials: true });
      localStorage.removeItem("jwt");
      delete axios.defaults.headers.common.Authorization;
      toast.success(data.message);
      setIsAuthenticated(false);
      setProfile(undefined);
      navigateTo("/login");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to logout");
    }
  };

  const closeMenu = () => setShow(false);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <div className="site-nav-inner">
          <Link to="/" className="site-brand" onClick={closeMenu}><span className="site-brand-icon"><LuFeather size={18} /></span><span>Cilli<strong>Blog</strong></span></Link>
          <div className="site-nav-links">{links.map((link) => <NavLink key={link.to} to={link.to} className={({ isActive }) => `site-nav-link ${isActive ? "site-nav-link-active" : ""}`}>{link.label}</NavLink>)}</div>
          <div className="site-nav-actions">
            {isAuthenticated && user?.role === "admin" && <Link to="/dashboard" className="site-dashboard-link">Dashboard <LuArrowRight size={14} /></Link>}
            {isAuthLoading ? <span className="site-auth-check">Checking session…</span> : isAuthenticated ? <button type="button" onClick={handleLogout} className="site-login-link">Sign out</button> : <Link to="/login" className="site-login-link">Sign in <LuArrowRight size={14} /></Link>}
          </div>
          <button type="button" className="site-menu-toggle" aria-label={show ? "Close menu" : "Open menu"} aria-expanded={show} onClick={() => setShow(!show)}>{show ? <LuX size={22} /> : <LuMenu size={22} />}</button>
        </div>
        {show && <div className="site-mobile-menu"><div className="site-mobile-links">{links.map((link) => <NavLink key={link.to} to={link.to} onClick={closeMenu}>{link.label}</NavLink>)}</div><div className="site-mobile-actions">{isAuthLoading ? <span className="site-auth-check">Checking session…</span> : <>{isAuthenticated && user?.role === "admin" && <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>}{isAuthenticated ? <button type="button" onClick={handleLogout}>Sign out</button> : <Link to="/login" onClick={closeMenu}>Sign in <LuArrowRight size={15} /></Link>}</>}</div></div>}
      </nav>
    </header>
  );
}

export default Navbar;
