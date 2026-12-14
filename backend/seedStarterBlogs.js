import "dotenv/config";
import mongoose from "mongoose";
import { User } from "./models/user.model.js";
import { Blog } from "./models/blog.model.js";

const starterStories = [
  {
    title: "Small Rituals for a More Focused Day",
    category: "Business",
    about: "A focused day rarely begins with a perfect plan. It usually starts with one small ritual: clearing the desk, writing down the most important task, and giving that task your full attention for a little while. Short breaks help your mind reset, while a simple end-of-day note makes tomorrow feel less crowded. You do not need a complicated productivity system to make steady progress. Choose a rhythm you can repeat, protect a little quiet time, and let consistency do the heavy lifting. The best routine is the one that leaves room for real life and still helps you move forward.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=85",
    imageId: "starter-focused-day",
  },
  {
    title: "The First Website Is Never the Last",
    category: "Coding",
    about: "Your first website may have uneven spacing, a color you would never choose today, and a button that took far too long to center. That is part of the point. Building something small teaches you how HTML, CSS, and JavaScript work together in a way tutorials alone cannot. Start with one useful page, make it readable on a phone, and ask someone to try it. Every bug you fix gives you a clearer mental model. The goal is not to make your first project perfect; it is to finish it, learn from it, and carry that momentum into the next one.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85",
    imageId: "starter-first-website",
  },
  {
    title: "What Cricket Teaches Us About Patience",
    category: "Sports",
    about: "A long cricket innings is built from decisions that rarely look dramatic on their own. Leave a ball outside off stump. Rotate the strike. Trust your partner. Wait for the delivery that deserves a boundary. The same patience shows up away from the pitch: progress comes from reading the situation, staying present, and not confusing a quiet spell with failure. Cricket makes room for individual brilliance, but it also rewards the team that keeps communicating through changing conditions. Whether you are watching from the stands or learning the game, there is something reassuring in seeing good judgment beat hurry over the course of a match.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85",
    imageId: "starter-cricket-patience",
  },
  {
    title: "Finding a Little Quiet in a Busy Week",
    category: "Devotion",
    about: "A busy week can make every moment feel spoken for. Finding quiet does not always mean leaving everything behind; sometimes it means pausing before the next task, taking a slow walk, or sitting with a cup of tea without reaching for your phone. A few minutes of stillness can help you notice what needs care and what can wait. People find that sense of grounding in different ways: prayer, reflection, music, nature, or a conversation with someone they trust. There is no single perfect routine. Start with a small pause that feels honest, and let it remind you that your attention is worth looking after.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    imageId: "starter-quiet-week",
  },
];

try {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is not configured");
  await mongoose.connect(process.env.MONGO_URI);

  const admin = await User.findOne({ email: "admin@gmail.com", role: "admin" });
  if (!admin) throw new Error("The dashboard admin account was not found");

  let created = 0;
  for (const story of starterStories) {
    const exists = await Blog.exists({ createdBy: admin._id, title: story.title });
    if (exists) continue;
    await Blog.create({
      title: story.title,
      category: story.category,
      about: story.about,
      adminName: admin.name,
      adminPhoto: admin.photo?.url,
      createdBy: admin._id,
      blogImage: { public_id: story.imageId, url: story.image },
    });
    created += 1;
  }
  console.log(`Starter blog seeding complete. Added ${created} new posts.`);
} finally {
  await mongoose.disconnect();
}
