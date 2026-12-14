import React from "react";
import { LuAtSign, LuGraduationCap, LuMapPin, LuPhone, LuShieldCheck, LuUserRound } from "react-icons/lu";
import { useAuth } from "../context/AuthProvider";

function MyProfile() {
  const { profile } = useAuth();
  const user = profile?.user || profile;
  const details = [
    { label: "Email address", value: user?.email, icon: LuAtSign },
    { label: "Phone number", value: user?.phone, icon: LuPhone },
    { label: "Education", value: user?.education, icon: LuGraduationCap },
    { label: "Account type", value: user?.role === "admin" ? "Creator" : user?.role, icon: LuShieldCheck },
  ].filter((item) => item.value);

  return (
    <section className="dashboard-profile-card">
      <div className="dashboard-profile-cover"><span className="dashboard-profile-cover-mark"><LuUserRound size={22} /></span><span className="dashboard-profile-badge"><LuMapPin size={13} /> CilliBlog community</span></div>
      <div className="dashboard-profile-body">
        <div className="dashboard-profile-identity">
          <div className="dashboard-profile-avatar">{user?.photo?.url ? <img src={user.photo.url} alt={`${user?.name || "Your"} profile`} /> : <LuUserRound size={30} />}</div>
          <div><span className="dashboard-profile-kicker">THE VOICE BEHIND THE STORIES</span><h2>{user?.name || "Your profile"}</h2><p>Sharing ideas, one story at a time.</p></div>
        </div>
        <div className="dashboard-profile-details">
          {details.map(({ label, value, icon: Icon }) => <div className="dashboard-profile-detail" key={label}><span className="dashboard-detail-icon"><Icon size={17} /></span><span><small>{label}</small><strong>{value}</strong></span></div>)}
        </div>
      </div>
    </section>
  );
}

export default MyProfile;
