import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { LuLogOut, LuSettings2 } from "react-icons/lu";
import { useAuth } from "../context/useAuth";
import LogoutConfirm from "./LogoutConfirm";

function AccountMenu({ user, onCloseMenu }) {
  const [open, setOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { setProfile, setIsAuthenticated } = useAuth();

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        setConfirmLogout(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogout = async () => {
    try {
      const { data } = await axios.get("https://blogging-platform-backend-68er.onrender.com/api/users/logout", { withCredentials: true });
      localStorage.removeItem("jwt");
      delete axios.defaults.headers.common.Authorization;
      setIsAuthenticated(false);
      setProfile(undefined);
      toast.success(data.message || "Signed out successfully");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to sign out");
    } finally {
      setConfirmLogout(false);
    }
  };

  return (
    <div className="account-menu" ref={menuRef}>
      <button type="button" className="account-menu-trigger" aria-haspopup="menu" aria-expanded={open} aria-label={`Account menu for ${user?.name || "user"}`} onClick={() => setOpen((value) => !value)}>
        <span className="site-account-avatar">{user?.photo?.url ? <img src={user.photo.url} alt="" /> : (user?.name?.trim()?.[0] || "R").toUpperCase()}</span>
        <span className="account-menu-name">{user?.name || "Account"}</span>
      </button>
      {open && <div className="account-menu-popover" role="menu">
        <div className="account-menu-caption">YOUR ACCOUNT</div>
        {user?.role !== "admin" && <Link to="/profile" role="menuitem" onClick={() => { setOpen(false); onCloseMenu?.(); }}><LuSettings2 size={16} /> Profile settings</Link>}
        <button type="button" role="menuitem" className="account-menu-signout" onClick={() => { setOpen(false); onCloseMenu?.(); setConfirmLogout(true); }}><LuLogOut size={16} /> Sign out</button>
      </div>}
      {confirmLogout && <LogoutConfirm onCancel={() => setConfirmLogout(false)} onConfirm={handleLogout} />}
    </div>
  );
}

export default AccountMenu;
