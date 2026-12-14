import "dotenv/config";
import mongoose from "mongoose";
import { User } from "./models/user.model.js";
import { Blog } from "./models/blog.model.js";

const starterStories = [
  {
    title: "Small Rituals for a More Focused Day",
    category: "Business",
    about: `A focused day does not begin when every distraction disappears. It begins when you decide what deserves your attention first. A clear desk can help, but a clear next step helps more: write down one task that would make the day feel useful, then give it a small, protected block of time.

## Start with one honest priority

Long task lists can make everything feel equally urgent. Instead, choose one important piece of work and describe what “finished for today” looks like. That could be outlining a proposal, fixing one part of a project, or making the first call. A specific target is easier to begin than a vague promise to be productive.

## Build a rhythm you can repeat

Small rituals make it easier to return to the work. Put your phone out of reach, keep a glass of water nearby, and work in a stretch that feels realistic. Then stand up, look away from the screen, and take a short break. A routine should support your energy, not punish you for being human. If the day changes, adjust the plan and begin again at the next useful moment.

## Make progress visible

At the end of a work session, note what moved forward and what the next step will be. This tiny handoff helps you close the day without carrying every unfinished thought into the evening. It also gives tomorrow a starting point, instead of another decision to make before you can begin.

Focus is less like a switch and more like a path you clear one step at a time. Choose a priority, make space for it, and give yourself permission to work steadily rather than perfectly. Over time, those ordinary choices become reliable momentum.` ,
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=85",
    imageId: "starter-focused-day",
  },
  {
    title: "The First Website Is Never the Last",
    category: "Coding",
    about: `Your first website might have uneven spacing, a color you would never pick today, and a button that takes an entire evening to line up. That is not a reason to hide it. It is proof that you have moved from watching someone build to making decisions yourself.

## Begin with a small, real idea

Pick a simple purpose: introduce yourself, collect a few favorite recipes, or explain something you know well. Sketch the page on paper and decide what a visitor should understand first. A clear goal keeps the project small enough to finish and gives every design choice a reason to exist.

## Learn the pieces by putting them together

HTML gives the page its structure, CSS shapes how it looks, and JavaScript can make it respond to people. You do not need to master all three before you start. Build one section, change it, and notice what happens. When a heading is too close to an image or a button does nothing, you have a concrete question to investigate. That kind of learning tends to stick because it is connected to something you care about.

## Make it kind to real people

Open the page on a phone. Can someone read the text without zooming? Is the contrast comfortable? Do buttons say what they will do? Ask a friend to use the page without coaching them. The places where they pause are useful feedback, not a verdict on your skill.

## Finish, then make the next version

There will always be another detail to polish. Decide what “good enough to share” means, publish the first version, and write down what you want to improve next. Fixing bugs and revisiting decisions is part of building software, not evidence that you failed to plan.

Your first website is a beginning, not a portfolio verdict. Make something small, let somebody use it, and carry what you learn into the next project. The confidence comes from finishing and returning to the work, one thoughtful improvement at a time.` ,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85",
    imageId: "starter-first-website",
  },
  {
    title: "What Cricket Teaches Us About Patience",
    category: "Sports",
    about: `The first thing a batter learns is that not every ball needs an answer. Some invite a confident shot; others are better left alone. From the stands, those quiet decisions can look ordinary. Across an innings, they become the difference between rushing at the game and understanding the moment in front of you.

## Patience is an active choice

A batter is not simply waiting. They are watching the bowler's line and length, noticing the field, trusting their footwork, and deciding whether the risk is worth taking. Leaving a ball can be as deliberate as striking one. It protects the wicket, preserves a partnership, and gives the player another chance to read what is changing.

That kind of patience is useful because it stays awake. It is not stubbornly following a plan after the conditions have changed. The pitch, score, light, and bowler all ask for attention. Good judgment means being prepared, then responding to what is actually happening rather than forcing the shot you imagined before the over began.

## The quiet work behind a boundary

A boundary is easy to remember because it is visible and exciting. The smaller choices that made it possible are easier to miss: rotating the strike, recovering after a dot ball, and keeping enough calm to recognize the right delivery. Progress away from sport often works the same way. We celebrate the finished project or the achieved goal, while the patient practice that supported it happens out of sight.

This does not mean every slow spell is secretly a breakthrough. Sometimes a plan needs to change, a player needs support, or a team needs to reset. Patience gives people time to see that clearly. It keeps one difficult over from becoming a story about the whole match, and one setback from becoming a judgment about what comes next.

## A partnership makes the innings

Cricket also reminds us that patience is shared. Batters call, listen, and trust each other to make quick decisions together. Teammates keep encouraging one another when the scoreboard stops moving. Individual skill matters, but communication helps a group stay composed when pressure rises.

Whether you follow every score or are still learning the game, there is something reassuring in watching a team stay attentive. Prepare well, notice the situation, and let the right moment arrive. The next ball will come soon enough.` ,
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85",
    imageId: "starter-cricket-patience",
  },
  {
    title: "Finding a Little Quiet in a Busy Week",
    category: "Devotion",
    about: `A busy week can make every moment feel spoken for. Even the pauses get filled with messages, errands, and the feeling that we should be doing one more thing. Finding quiet does not always mean leaving life behind. Sometimes it means giving one ordinary moment your full attention before moving on.

## Make a small pause possible

Choose something simple enough to repeat: take a slow walk around the block, sit with a cup of tea before opening your inbox, or leave your phone in another room for a few minutes. The point is not to create a perfect routine. It is to make a little space where your mind can catch up with the day.

## Notice what the noise hides

When things slow down, you may notice that you are tired, that a conversation needs care, or that a task can wait until tomorrow. Stillness does not solve every problem, but it can help separate what matters from what is merely loud. That distinction makes it easier to respond with intention instead of moving automatically from one demand to another.

People find grounding in different ways. For some it is prayer or reading; for others it is music, time outdoors, a familiar ritual, or an honest conversation with someone they trust. There is no single practice that works for every person or every season. Let your own experience guide you, and give yourself room to change the routine when life changes.

## Carry the calm back with you

A quiet moment is not an escape from responsibility. It can be a way to return to it with more patience and a clearer sense of what deserves your energy. Start small, without asking the pause to transform your whole week. A few attentive minutes are still yours, and that can be enough to begin again.` ,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    imageId: "starter-quiet-week",
  },
  {
    title: "The Small Joy of Reading Slowly",
    category: "Entertainment",
    about: `Reading does not have to be a race to the last page. Some of the best moments happen when we slow down: rereading a sentence that feels familiar, pausing to picture a place, or carrying one thoughtful idea into the rest of the day. A book can be more than a story you finish. It can be a place you return to for a few minutes at a time.

## Let curiosity choose the book

There is no required list to complete before you are allowed to call yourself a reader. Follow a question, a recommendation, a subject you have always wondered about, or a cover that catches your eye. If a book is not working for you, it is okay to set it aside. Reading becomes more inviting when it is guided by genuine interest instead of a sense of homework.

## Make room for a few pages

You do not need a perfect reading nook or a completely free evening. Keep a book where a small pause naturally happens: beside your bed, in your bag, or near the chair where you drink your morning tea. A few pages on a commute or before sleep still count. Short visits are easier to return to, and the habit can grow without demanding more time than you have.

## Stay with the sentence that stays with you

When a line feels familiar, stop for a moment. Ask why it caught your attention. Maybe it describes something you have experienced, gives a name to a feeling, or opens a window into somebody else's life. You do not need to analyze every page. Let the occasional sentence travel with you and see what it changes about the way you notice the world.

The small joy of reading is not measured by how quickly the stack gets smaller. It lives in the minutes you give to a good idea and the pleasure of choosing to come back tomorrow. One page, one pause, one book you truly want to read: that is a lovely place to begin.` ,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=85",
    imageId: "starter-reading-slowly",
  },
];

try {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is not configured");
  await mongoose.connect(process.env.MONGO_URI);

  const admin = await User.findOne({ email: "admin@gmail.com", role: "admin" });
  if (!admin) throw new Error("The dashboard admin account was not found");

  let created = 0;
  let updated = 0;
  for (const story of starterStories) {
    const exists = await Blog.findOne({ createdBy: admin._id, title: story.title });
    if (exists) {
      if (exists.about !== story.about) {
        exists.about = story.about;
        await exists.save();
        updated += 1;
      }
      continue;
    }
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
  console.log(`Starter blog seeding complete. Added ${created} new posts and refreshed ${updated} post.`);
} finally {
  await mongoose.disconnect();
}
