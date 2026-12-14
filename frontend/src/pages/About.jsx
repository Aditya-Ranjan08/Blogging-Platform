import React from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuCode, LuCloud, LuFeather, LuHeart, LuLayers3, LuSparkles, LuTerminal } from "react-icons/lu";
import { useAuth } from "../context/AuthProvider";

const expertise = [
  { icon: LuCode, title: "Frontend", details: "React, Angular, Vue, JavaScript, HTML, CSS, and thoughtful responsive design." },
  { icon: LuTerminal, title: "Backend", details: "Node.js, Express, Django, and practical experience with SQL and MongoDB." },
  { icon: LuLayers3, title: "Building & shipping", details: "Docker, Kubernetes, CI/CD, and the craft of taking an idea into production." },
  { icon: LuCloud, title: "Cloud", details: "AWS, Azure, and Google Cloud for applications that can grow with their users." },
];

function About() {
  const { profile } = useAuth();
  const user = profile?.user || profile;
  const name = user?.name || "Aditya Ranjan";

  return (
    <main className="about-page">
      <section className="about-hero"><div className="about-hero-inner"><span className="about-eyebrow"><LuFeather size={15} /> A LITTLE ABOUT THE PERSON BEHIND THE PAGE</span><h1>Hey, I’m <em>{name.split(" ")[0]}.</em><br />Builder by day.<br />Story lover always.</h1><p>I enjoy making useful things for the web and sharing the lessons, curiosities, and small discoveries along the way.</p><a href="#about-story" className="about-hero-link">Get to know me <LuArrowRight size={16} /></a><span className="about-hero-orbit about-hero-orbit-one" /><span className="about-hero-orbit about-hero-orbit-two" /><span className="about-hero-mark"><LuCode size={27} /></span></div></section>

      <section className="about-story-section" id="about-story"><div className="about-story-aside"><span>01 / THE STORY</span><div className="about-story-line" /><span className="about-aside-quote">“</span></div><div className="about-story-copy"><span className="about-section-kicker">NICE TO MEET YOU</span><h2>Curiosity is where<br />good work begins.</h2><p>I’m {name}, a full stack developer who enjoys turning thoughtful ideas into useful, friendly web experiences. I like working across the stack—from shaping a clear interface to building the logic and data behind it.</p><p>Over the years, I’ve built full stack applications, collaborated with teams, and kept learning as tools and technologies evolve. I care about solving real problems, sweating the small details, and making software feel a little more human.</p><div className="about-signoff"><span className="about-signoff-icon"><LuHeart size={17} /></span><span>Always learning. Always building.</span></div></div></section>

      <section className="about-expertise-section"><div className="about-section-heading"><span className="about-section-kicker"><LuSparkles size={14} /> WHAT I WORK WITH</span><h2>A toolkit for turning ideas<br />into experiences.</h2><p>A mix of technologies that helps me build across the whole product.</p></div><div className="about-expertise-grid">{expertise.map(({ icon: Icon, title, details }, index) => <article className="about-expertise-card" key={title}><span className="about-expertise-number">0{index + 1}</span><span className="about-expertise-icon"><Icon size={20} /></span><h3>{title}</h3><p>{details}</p></article>)}</div></section>

      <section className="about-life-section"><div className="about-life-art"><div className="about-life-orbit" /><span className="about-life-star">✳</span><span className="about-life-ball">●</span><div className="about-life-caption"><LuHeart size={15} /> THE THINGS THAT KEEP ME GOING</div></div><div className="about-life-copy"><span className="about-section-kicker">OUTSIDE THE EDITOR</span><h2>A little friendly<br />competition helps.</h2><p>I’m a big cricket fan and admire Virat Kohli for the focus and determination he brings to the game. My twin brother Abhinay is my favorite person and biggest inspiration—our friendly rivalry keeps life interesting, and his support keeps me moving forward.</p><div className="about-interest-tags"><span>Cricket</span><span>Learning</span><span>Building things</span></div></div></section>

      <section className="about-contact-cta"><div><span>LET’S MAKE SOMETHING MEANINGFUL</span><h2>Good ideas are better shared.</h2><p>Have a project in mind or a story to tell? I’d be happy to hear from you.</p></div><Link to="/contact">Say hello <LuArrowRight size={16} /></Link></section>
    </main>
  );
}

export default About;
