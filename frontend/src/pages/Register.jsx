import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { LuArrowRight, LuBookOpen, LuCamera, LuFeather, LuSparkles, LuUpload } from "react-icons/lu";

function Register() {
  const navigateTo = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [education, setEducation] = useState("");
  const [photo, setPhoto] = useState("");
  const [photoPreview, setPhotoPreview] = useState("");

  const changePhotoHandler = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);
    formData.append("role", role);
    formData.append("education", education);
    formData.append("photo", photo);
    try {
      const { data } = await axios.post(
        "https://blogging-platform-backend-68er.onrender.com/api/users/register",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );
      toast.success(data.message || "User registered successfully");
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setRole("");
      setEducation("");
      setPhoto("");
      setPhotoPreview("");
      navigateTo("/login");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Please fill required fields");
    }
  };

  return (
    <main className="auth-page auth-page-register">
      <div className="auth-shell auth-shell-register">
        <section className="auth-story auth-story-register" aria-label="Join the CilliBlog community">
          <Link to="/" className="auth-brand auth-brand-light">
            <span className="auth-brand-icon"><LuFeather size={20} /></span>
            Cilli<span>Blog</span>
          </Link>
          <div className="auth-story-copy">
            <span className="auth-eyebrow"><LuSparkles size={15} /> A SPACE FOR EVERY STORY</span>
            <h1>Your voice<br />belongs <em>here.</em></h1>
            <p>Meet curious minds, discover fresh perspectives, and give your ideas a place to grow.</p>
            <div className="auth-feature-list">
              <span><LuBookOpen size={18} /> Read beyond the headlines</span>
              <span><LuFeather size={18} /> Publish stories that matter to you</span>
            </div>
          </div>
          <div className="auth-community-card"><span className="auth-community-icon"><LuFeather size={19} /></span><div><strong>A good story brings us closer.</strong><small>Come be part of the conversation.</small></div><LuArrowRight className="auth-community-arrow" size={18} /></div>
          <span className="auth-orb auth-orb-one" /><span className="auth-orb auth-orb-two" />
        </section>

        <section className="auth-form-panel auth-register-panel">
          <div className="auth-form-wrap auth-register-wrap">
            <div className="auth-mobile-brand"><span className="auth-brand-icon"><LuFeather size={19} /></span>Cilli<span>Blog</span></div>
            <div className="auth-form-heading auth-register-heading">
              <span className="auth-eyebrow auth-eyebrow-warm">LET’S GET YOU STARTED</span>
              <h2>Join the conversation.</h2>
              <p>Create your free account and make yourself at home.</p>
            </div>

            <form onSubmit={handleRegister} className="auth-form auth-register-form">
              <div className="auth-field-grid">
                <div className="auth-field"><label className="auth-label" htmlFor="register-name">Your name</label><input id="register-name" type="text" placeholder="e.g. Aditi Sharma" value={name} onChange={(e) => setName(e.target.value)} className="auth-input" autoComplete="name" required /></div>
                <div className="auth-field"><label className="auth-label" htmlFor="register-phone">Phone number</label><input id="register-phone" type="tel" placeholder="Your phone number" value={phone} onChange={(e) => setPhone(e.target.value)} className="auth-input" autoComplete="tel" required /></div>
              </div>

              <div className="auth-field-grid">
                <div className="auth-field"><label className="auth-label" htmlFor="register-role">Account type</label><select id="register-role" value={role} onChange={(e) => setRole(e.target.value)} className="auth-input auth-select" required><option value="">Choose a role</option><option value="user">Reader</option><option value="admin">Creator</option></select></div>
                <div className="auth-field"><label className="auth-label" htmlFor="register-education">Education</label><select id="register-education" value={education} onChange={(e) => setEducation(e.target.value)} className="auth-input auth-select" required><option value="">Choose education</option><option value="B.Tech">B.Tech</option><option value="BCA">BCA</option><option value="MCA">MCA</option><option value="MBA">MBA</option><option value="M.Tech">M.Tech</option></select></div>
              </div>

              <div className="auth-field"><label className="auth-label" htmlFor="register-email">Email address</label><input id="register-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="auth-input" autoComplete="email" required /></div>
              <div className="auth-field"><label className="auth-label" htmlFor="register-password">Password</label><input id="register-password" type="password" placeholder="Create a password (at least 8 characters)" value={password} onChange={(e) => setPassword(e.target.value)} className="auth-input" autoComplete="new-password" minLength={8} required /></div>

              <div className="auth-field"><span className="auth-label">Profile photo</span><label className="auth-upload" htmlFor="register-photo">
                <span className="auth-avatar-preview">{photoPreview ? <img src={photoPreview} alt="Your profile preview" /> : <LuCamera size={21} />}</span>
                <span className="auth-upload-copy"><strong>{photo ? photo.name : "Add a profile photo"}</strong><small>JPG, PNG or WebP · a friendly face works best</small></span>
                <span className="auth-upload-action"><LuUpload size={15} /> Browse</span>
              </label><input id="register-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={changePhotoHandler} className="auth-file-input" required /></div>

              <button type="submit" className="auth-submit">Create my account <LuArrowRight size={18} /></button>
            </form>

            <p className="auth-switch">Already a member? <Link to="/login">Sign in <LuArrowRight size={14} /></Link></p>
            <p className="auth-legal">By joining, you agree to keep this a kind place for stories and ideas.</p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Register;
