import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { LuArrowRight, LuBookOpen, LuFeather, LuLockKeyhole, LuMail, LuSparkles } from "react-icons/lu";

function Login() {
  const { setIsAuthenticated, setProfile } = useAuth();
  const navigateTo = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "https://blogging-platform-backend-68er.onrender.com/api/users/login",
        { email, password, role },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        },
      );
      toast.success(data.message || "User logged in successfully", { duration: 3000 });
      if (data.token) {
        localStorage.setItem("jwt", data.token);
        axios.defaults.headers.common.Authorization = `Bearer ${data.token}`;
      }
      setIsAuthenticated(true);
      setProfile(data.user);
      setEmail("");
      setPassword("");
      setRole("");
      navigateTo("/");
    } catch (error) {
      console.log(error);
      const serverMessage = error.response?.data?.message || error.response?.data?.error;
      toast.error(serverMessage || "Login request failed. Please try again.", { duration: 4000 });
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell auth-shell-login">
        <section className="auth-story" aria-label="Welcome to CilliBlog">
          <Link to="/" className="auth-brand auth-brand-light">
            <span className="auth-brand-icon"><LuFeather size={20} /></span>
            Cilli<span>Blog</span>
          </Link>
          <div className="auth-story-copy">
            <span className="auth-eyebrow"><LuSparkles size={15} /> YOUR NEXT CHAPTER STARTS HERE</span>
            <h1>Great ideas<br />deserve to be <em>read.</em></h1>
            <p>Find your people, follow your curiosity, and share the stories only you can tell.</p>
            <div className="auth-feature-list">
              <span><LuBookOpen size={18} /> A little inspiration, every day</span>
              <span><LuFeather size={18} /> A welcoming home for your words</span>
            </div>
          </div>
          <div className="auth-story-note"><span className="auth-note-mark">“</span><p>There is no greater agony than bearing an untold story inside you.</p><small>— Maya Angelou</small></div>
          <span className="auth-orb auth-orb-one" /><span className="auth-orb auth-orb-two" />
        </section>

        <section className="auth-form-panel">
          <div className="auth-form-wrap">
            <div className="auth-mobile-brand"><span className="auth-brand-icon"><LuFeather size={19} /></span>Cilli<span>Blog</span></div>
            <div className="auth-form-heading">
              <span className="auth-eyebrow auth-eyebrow-warm">WELCOME BACK</span>
              <h2>Pick up where<br className="auth-title-break" /> you left off.</h2>
              <p>Your reading list and favorite creators are waiting.</p>
            </div>

            <form onSubmit={handleLogin} className="auth-form">
              <label className="auth-label" htmlFor="login-role">I’m here as</label>
              <select id="login-role" value={role} onChange={(e) => setRole(e.target.value)} className="auth-input auth-select" required>
                <option value="">Choose your account type</option>
                <option value="user">Reader</option>
                <option value="admin">Creator</option>
              </select>

              <label className="auth-label" htmlFor="login-email">Email address</label>
              <div className="auth-input-wrap"><LuMail className="auth-input-icon" size={18} /><input id="login-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="auth-input" autoComplete="email" required /></div>

              <label className="auth-label" htmlFor="login-password">Password</label>
              <div className="auth-input-wrap"><LuLockKeyhole className="auth-input-icon" size={18} /><input id="login-password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} className="auth-input" autoComplete="current-password" required /></div>

              <button type="submit" className="auth-submit">Sign in <LuArrowRight size={18} /></button>
            </form>

            <p className="auth-switch">New to CilliBlog? <Link to="/register">Create your account <LuArrowRight size={14} /></Link></p>
            <p className="auth-legal">By continuing, you agree to keep this a kind place for stories and ideas.</p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;
