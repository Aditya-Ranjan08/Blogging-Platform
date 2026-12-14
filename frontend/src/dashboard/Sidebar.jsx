import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LuBookOpen, LuFeather, LuFilePlus2, LuGauge, LuHouse, LuMenu, LuUserRound, LuX } from "react-icons/lu";

const items = [
  { label: "Overview", icon: LuGauge },
  { label: "My Blogs", icon: LuBookOpen },
  { label: "Create Blog", icon: LuFilePlus2 },
  { label: "My Profile", icon: LuUserRound },
];

function Sidebar({ component, setComponent }) {
  const [show, setShow] = useState(false);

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
          {items.map(({ label, icon }) => (
            <button type="button" key={label} onClick={() => choosePage(label)} className={`dashboard-nav-item ${component === label ? "dashboard-nav-active" : ""}`} aria-current={component === label ? "page" : undefined}>
              {React.createElement(icon, { size: 18 })}<span>{label}</span>{component === label && <span className="dashboard-nav-indicator" />}
            </button>
          ))}
        </nav>
        <div className="dashboard-sidebar-bottom">
          <Link to="/" className="dashboard-side-link"><LuHouse size={17} /> Back to website</Link>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
