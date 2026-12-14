import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { LuAtSign, LuCamera, LuCheck, LuGraduationCap, LuLockKeyhole, LuPhone, LuShieldCheck, LuUpload, LuUserRound } from "react-icons/lu";
import { useAuth } from "../context/AuthProvider";

const API_URL = "https://blogging-platform-backend-68er.onrender.com/api/users";

function MyProfile() {
  const { profile, setProfile } = useAuth();
  const user = profile?.user || profile;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [education, setEducation] = useState("");
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    if (!user) return;
    setName(user.name || "");
    setEmail(user.email || "");
    setPhone(user.phone || "");
    setEducation(user.education || "");
    setPhotoPreview("");
    setPhoto(null);
  }, [user?._id, user?.name, user?.email, user?.phone, user?.education, user?.photo?.url]);

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error("Choose a JPG, PNG or WebP image");
      event.target.value = "";
      return;
    }
    setPhoto(file);
    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleProfileSave = async (event) => {
    event.preventDefault();
    setSavingProfile(true);
    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("email", email.trim());
    formData.append("phone", phone.trim());
    formData.append("education", education);
    if (photo) formData.append("photo", photo);

    try {
      const { data } = await axios.put(`${API_URL}/my-profile`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });
      setProfile(data.user);
      setPhoto(null);
      setPhotoPreview("");
      toast.success(data.message || "Profile updated successfully");
    } catch (error) {
      const message = error.response?.status === 404
        ? "The profile update route is missing from the deployed backend. Deploy the latest backend changes and try again."
        : error.response?.data?.message || "Could not update your profile";
      toast.error(message);
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSave = async (event) => {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    setSavingPassword(true);
    try {
      const { data } = await axios.put(`${API_URL}/change-password`, { currentPassword, newPassword }, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      toast.success(data.message || "Password changed successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      const message = error.response?.status === 404
        ? "The password update route is missing from the deployed backend. Deploy the latest backend changes and try again."
        : error.response?.data?.message || "Could not change your password";
      toast.error(message);
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="profile-settings-page">
      <section className="profile-settings-intro"><span><LuShieldCheck size={18} /></span><div><h2>Your account, your way.</h2><p>Keep your public details up to date and protect your account with a strong password.</p></div></section>

      <form className="profile-edit-card" onSubmit={handleProfileSave}>
        <aside className="profile-edit-aside"><div className="profile-edit-avatar">{photoPreview || user?.photo?.url ? <img src={photoPreview || user.photo.url} alt="Profile preview" /> : <LuUserRound size={34} />}</div><h3>{name || "Your name"}</h3><span className="profile-edit-role"><LuShieldCheck size={13} /> {user?.role === "admin" ? "Creator account" : "Reader account"}</span><label className="profile-photo-button" htmlFor="profile-photo"><LuCamera size={15} /> Change photo</label><input id="profile-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhotoChange} className="profile-photo-input" /><small>JPG, PNG or WebP</small><div className="profile-edit-aside-note"><LuCheck size={14} /> Your profile helps readers recognize your stories.</div></aside>

        <div className="profile-edit-fields"><div className="profile-form-heading"><span>PERSONAL DETAILS</span><h3>Edit your profile</h3><p>These details help your CilliBlog profile stay current.</p></div><div className="profile-fields-grid">
          <div className="profile-field"><label htmlFor="profile-name">Full name</label><div><LuUserRound size={16} /><input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required /></div></div>
          <div className="profile-field"><label htmlFor="profile-email">Email address</label><div><LuAtSign size={16} /><input id="profile-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required /></div></div>
          <div className="profile-field"><label htmlFor="profile-phone">Phone number</label><div><LuPhone size={16} /><input id="profile-phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" required /></div></div>
          <div className="profile-field"><label htmlFor="profile-education">Education</label><div><LuGraduationCap size={16} /><select id="profile-education" value={education} onChange={(event) => setEducation(event.target.value)} required><option value="">Select education</option><option value="B.Tech">B.Tech</option><option value="BCA">BCA</option><option value="MCA">MCA</option><option value="MBA">MBA</option><option value="M.Tech">M.Tech</option></select></div></div>
        </div><button type="submit" className="profile-save-button" disabled={savingProfile}><LuCheck size={16} /> {savingProfile ? "Saving changes…" : "Save profile changes"}</button></div>
      </form>

      <form className="password-edit-card" onSubmit={handlePasswordSave}><div className="profile-form-heading"><span>ACCOUNT SECURITY</span><h3>Change your password</h3><p>Use your current password to confirm this change.</p></div><div className="password-fields-grid"><div className="profile-field"><label htmlFor="current-password">Current password</label><div><LuLockKeyhole size={16} /><input id="current-password" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required /></div></div><div className="profile-field"><label htmlFor="new-password">New password</label><div><LuLockKeyhole size={16} /><input id="new-password" type="password" autoComplete="new-password" minLength={8} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required /></div></div><div className="profile-field"><label htmlFor="confirm-password">Confirm new password</label><div><LuLockKeyhole size={16} /><input id="confirm-password" type="password" autoComplete="new-password" minLength={8} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required /></div></div></div><div className="password-edit-footer"><span>Use at least 8 characters.</span><button type="submit" className="password-save-button" disabled={savingPassword}>{savingPassword ? "Updating…" : "Update password"}</button></div></form>
    </div>
  );
}

export default MyProfile;
