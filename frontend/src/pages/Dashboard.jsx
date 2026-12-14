import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import Sidebar from "../dashboard/Sidebar";
import MyProfile from "../dashboard/MyProfile";
import MyBlogs from "../dashboard/MyBlogs";
import CreateBlog from "../dashboard/CreateBlog";
import DashboardOverview from "../dashboard/DashboardOverview";
import { LuGauge, LuBookOpen, LuFilePlus2, LuUserRound } from "react-icons/lu";

const pageCopy = {
  Overview: { title: "Good to see you", subtitle: "Your creator space, all in one place.", icon: LuGauge },
  "My Blogs": { title: "Your stories", subtitle: "Manage the ideas you have shared with the world.", icon: LuBookOpen },
  "Create Blog": { title: "Write a new story", subtitle: "Every great post starts with a first line.", icon: LuFilePlus2 },
  "My Profile": { title: "Your profile", subtitle: "A little introduction to the voice behind the stories.", icon: LuUserRound },
};

const viewToComponent = {
  overview: "Overview",
  "my-blogs": "My Blogs",
  "create-blog": "Create Blog",
  "my-profile": "My Profile",
};

const componentToView = {
  Overview: "overview",
  "My Blogs": "my-blogs",
  "Create Blog": "create-blog",
  "My Profile": "my-profile",
};

function Dashboard() {
  const { profile } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [component, setComponent] = useState(() => viewToComponent[searchParams.get("view")] || "Overview");
  const changeComponent = (value) => {
    setComponent(value);
    const nextParams = new URLSearchParams(searchParams);
    if (value === "Overview") nextParams.delete("view");
    else nextParams.set("view", componentToView[value]);
    setSearchParams(nextParams, { replace: true });
  };
  const page = pageCopy[component] || pageCopy["My Blogs"];
  const PageIcon = page.icon;
  const user = profile?.user || profile;

  return (
    <div className="dashboard-layout">
      <Sidebar component={component} setComponent={changeComponent} />
      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="dashboard-breadcrumb"><span>WORKSPACE</span><span className="dashboard-breadcrumb-dot">/</span><strong>{component}</strong></div>
          <div className="dashboard-top-user"><span className="dashboard-top-avatar">{user?.photo?.url ? <img src={user.photo.url} alt="" /> : user?.name?.[0] || "W"}</span><span>{user?.name || "Writer"}</span></div>
        </header>
        <div className="dashboard-content">
          <div className="dashboard-page-heading">
            <span className="dashboard-heading-icon"><PageIcon size={19} /></span>
            <div><p>{component === "Overview" ? "YOUR CREATOR SPACE" : "CILLIBLOG WORKSPACE"}</p><h1>{component === "Overview" && user?.name ? `Welcome back, ${user.name.split(" ")[0]}` : page.title}</h1><span>{page.subtitle}</span></div>
          </div>
          {component === "Overview" ? <DashboardOverview user={user} setComponent={changeComponent} /> : component === "My Profile" ? <MyProfile /> : component === "Create Blog" ? <CreateBlog /> : <MyBlogs />}
        </div>
        <footer className="dashboard-footer"><span>Made for curious minds and good stories.</span><span>(c) CilliBlog</span></footer>
      </main>
    </div>
  );
}

export default Dashboard;
