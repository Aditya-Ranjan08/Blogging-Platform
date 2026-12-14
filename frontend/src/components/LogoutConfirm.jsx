import React, { useEffect } from "react";
import { LuLogOut, LuX } from "react-icons/lu";

function LogoutConfirm({ onCancel, onConfirm }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onCancel]);

  return (
    <div className="logout-dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className="logout-dialog" role="alertdialog" aria-modal="true" aria-labelledby="logout-dialog-title" aria-describedby="logout-dialog-description">
        <button type="button" className="logout-dialog-close" onClick={onCancel} aria-label="Close dialog"><LuX size={19} /></button>
        <div className="logout-dialog-icon"><LuLogOut size={22} /></div>
        <span className="logout-dialog-eyebrow">ONE LAST THING</span>
        <h2 id="logout-dialog-title">Ready to sign out?</h2>
        <p id="logout-dialog-description">You can always come back to your stories whenever you’re ready.</p>
        <div className="logout-dialog-actions">
          <button type="button" className="logout-dialog-cancel" onClick={onCancel}>Stay signed in</button>
          <button type="button" className="logout-dialog-confirm" onClick={onConfirm}><LuLogOut size={16} /> Sign out</button>
        </div>
      </section>
    </div>
  );
}

export default LogoutConfirm;
