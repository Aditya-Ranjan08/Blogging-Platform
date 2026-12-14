import React from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuBookOpen, LuFeather, LuHeart, LuMessagesSquare, LuPenLine, LuSparkles, LuUsersRound } from "react-icons/lu";
import { useAuth } from "../context/useAuth";

const aboutPillars = [
  { icon: LuBookOpen, title: "Stories worth your time", details: "Explore thoughtful posts across sports, culture, learning, devotion, business, and everyday life." },
  { icon: LuPenLine, title: "A place for writers", details: "Creators can share what they know, what they love, and the lessons they have picked up along the way." },
  { icon: LuUsersRound, title: "Many points of view", details: "Every writer brings a different experience. Together, those voices make the reading richer." },
  { icon: LuMessagesSquare, title: "Curiosity comes first", details: "Find a new idea, follow a topic, and leave with something interesting to think about." },
];

function About() {
  const { profile } = useAuth();
  const user = profile?.user || profile;
  const isCreator = user?.role === "admin";
  const pillars = isCreator ? [
    { icon: LuPenLine, title: "Write your story", details: "Choose a subject you care about, give it a clear title, and write in your own voice. A specific moment or useful lesson makes a strong starting point." },
    { icon: LuBookOpen, title: "Create a post", details: "Open Create Blog in your dashboard, select a topic, add your story and a fitting cover photo, then publish it for the community." },
    { icon: LuUsersRound, title: "Reach more readers", details: "Published stories appear in the CilliBlog library and on your creator profile, where readers can discover your work." },
    { icon: LuMessagesSquare, title: "Share your ideas", details: "Copy your published story’s link and share it with friends or your community. Keep your posts updated from My Blogs." },
  ] : aboutPillars;

  return (
    <main className="about-page">
      <section className="about-hero"><div className="about-hero-inner"><span className="about-eyebrow"><LuFeather size={15} /> {isCreator ? "YOUR CREATOR SPACE" : "A LITTLE ABOUT CILLIBLOG"}</span><h1>{isCreator ? <>Your ideas<br /><em>deserve a page.</em></> : <>A home for <em>good stories.</em><br />Made for curious minds.</>}</h1><p>{isCreator ? "CilliBlog gives every creator a place to turn their interests, experience, and point of view into stories readers can discover and share." : "CilliBlog is a community publishing space for useful ideas, personal perspectives, and the stories that make us see things differently."}</p><a href="#about-story" className="about-hero-link">{isCreator ? "How to share your ideas" : "Discover what we’re about"} <LuArrowRight size={16} /></a><span className="about-hero-orbit about-hero-orbit-one" /><span className="about-hero-orbit about-hero-orbit-two" /><span className="about-hero-mark"><LuFeather size={27} /></span></div></section>

      <section className="about-story-section" id="about-story"><div className="about-story-aside"><span>01 / {isCreator ? "YOUR STORY" : "OUR STORY"}</span><div className="about-story-line" /><span className="about-aside-quote">“</span></div><div className="about-story-copy"><span className="about-section-kicker">{isCreator ? "A PLACE TO PUBLISH" : "WHY CILLIBLOG EXISTS"}</span><h2>{isCreator ? <>Turn what you know<br />into a story.</> : <>Every good story<br />opens a new window.</>}</h2><p>{isCreator ? "Your perspective is what makes a post yours. Share a sports insight, a personal lesson, a how-to, or a subject you cannot stop exploring. Write clearly, add the details that help readers understand, and let your voice come through." : "CilliBlog brings readers and writers together around ideas worth sharing. From a match that teaches patience to a small lesson from daily life, the best posts give us a fresh way to look at familiar things."}</p><p>{isCreator ? "To get started, choose Create Blog from your dashboard. Add a descriptive title, select the closest topic, write your post, and choose a cover image that fits. Publish when it is ready; your story can then be found in the library and through your creator profile. Share its link so more people can read and join the conversation." : "Browse by topic, discover new creators, or settle into a story that catches your eye. Writers can publish their own posts and find readers who are curious about the same things. We want the experience to feel welcoming, easy to explore, and full of voices with something real to say."}</p><div className="about-signoff"><span className="about-signoff-icon"><LuHeart size={17} /></span><span>{isCreator ? "Your experience could be someone’s next great read." : "Made for readers and storytellers."}</span></div></div></section>

      <section className="about-expertise-section"><div className="about-section-heading"><span className="about-section-kicker"><LuSparkles size={14} /> {isCreator ? "HOW TO GET YOUR STORY OUT THERE" : "WHAT YOU’LL FIND HERE"}</span><h2>{isCreator ? <>From first thought<br />to shared story.</> : <>A little something<br />for every curious mind.</>}</h2><p>{isCreator ? "A few simple steps help readers find, enjoy, and share your work." : "Read at your pace, explore a new subject, and meet the people behind the posts."}</p></div><div className="about-expertise-grid">{pillars.map(({ icon, title, details }, index) => <article className="about-expertise-card" key={title}><span className="about-expertise-number">0{index + 1}</span><span className="about-expertise-icon">{React.createElement(icon, { size: 20 })}</span><h3>{title}</h3><p>{details}</p></article>)}</div></section>

      <section className="about-life-section"><div className="about-life-art"><div className="about-life-orbit" /><span className="about-life-star">✳</span><span className="about-life-ball">●</span><div className="about-life-caption"><LuHeart size={15} /> {isCreator ? "YOUR VOICE ADDS TO THE STORY" : "A COMMUNITY OF MANY VOICES"}</div></div><div className="about-life-copy"><span className="about-section-kicker">{isCreator ? "KEEP BUILDING YOUR VOICE" : "THE PEOPLE BEHIND THE POSTS"}</span><h2>{isCreator ? <>Publish with care.<br />Share with pride.</> : <>Written by people.<br />Read together.</>}</h2><p>{isCreator ? "The strongest posts are honest, thoughtful, and useful to someone. You do not need to be an expert in everything—start with what you know, explain it in your own words, and give readers a reason to care." : "Every post starts with a person who has something to share. CilliBlog gives creators a place to tell their story and readers a simple way to find their next favorite read. The community grows with every perspective added."}</p><div className="about-interest-tags">{isCreator ? <><span>Write clearly</span><span>Choose a topic</span><span>Share the link</span></> : <><span>Read stories</span><span>Meet creators</span><span>Share ideas</span></>}</div></div></section>

      <section className="about-contact-cta"><div><span>{isCreator ? "READY WHEN YOU ARE" : "COME BE PART OF IT"}</span><h2>{isCreator ? "Your next story starts here." : "Your next good read is waiting."}</h2><p>{isCreator ? "Open your creator dashboard and turn an idea into a post for the community." : "Explore the latest stories or get in touch with the CilliBlog team."}</p></div><Link to={isCreator ? "/dashboard" : "/blogs"}>{isCreator ? "Create a story" : "Explore stories"} <LuArrowRight size={16} /></Link></section>
    </main>
  );
}

export default About;
