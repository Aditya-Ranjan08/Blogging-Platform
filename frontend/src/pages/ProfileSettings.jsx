import React from "react";
import { Navigate } from "react-router-dom";
import { LuSettings2 } from "react-icons/lu";
import MyProfile from "../dashboard/MyProfile";
import { useAuth } from "../context/useAuth";

function ProfileSettings() {
  const { isAuthenticated, isAuthLoading } = useAuth();

  if (isAuthLoading) return <div className="site-auth-page-loading">Loading your account…</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <main className="account-settings-page">
      <div className="account-settings-inner">
        <div className="account-settings-heading">
          <span><LuSettings2 size={17} /> YOUR ACCOUNT</span>
          <h1>Profile &amp; security</h1>
          <p>Update the details readers see and keep your account secure.</p>
        </div>
        <MyProfile />
      </div>
    </main>
  );
}

export default ProfileSettings;
