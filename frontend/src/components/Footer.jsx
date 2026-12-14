import React from "react";
import { Link } from "react-router-dom";
import { LuArrowUpRight, LuFeather, LuHeart } from "react-icons/lu";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main container mx-auto">
        <div className="site-footer-about"><Link to="/" className="site-brand site-footer-brand"><span className="site-brand-icon"><LuFeather size={18} /></span><span>Cilli<strong>Blog</strong></span></Link><p>A little corner of the internet for good stories, curious minds, and ideas worth sharing.</p><span className="site-footer-note"><LuHeart size={13} /> Made for readers and storytellers</span></div>
        <div className="site-footer-col"><span>EXPLORE</span><Link to="/blogs">All stories</Link><Link to="/creators">Our creators</Link></div>
        <div className="site-footer-col"><span>ABOUT</span><Link to="/about">Our story</Link><Link to="/contact">Get in touch</Link></div>
        <Link to="/blogs" className="site-footer-cta"><span>Have a few minutes?</span><strong>Find your next read.</strong><span className="site-footer-cta-arrow"><LuArrowUpRight size={17} /></span></Link>
      </div>
      <div className="site-footer-bottom"><div className="container mx-auto"><span>© 2026 CilliBlog. All stories, shared with care.</span><Link to="/">Back to top ↑</Link></div></div>
    </footer>
  );
}

export default Footer;
