// Facts from youtube.com/@Brookhiddink (yt-dlp, 8 Dec 2026) and highticket.io (8 Dec 2026).
export const FACTS = {
  lastLong: "29 Oct 2025",
  lastShort: "21 Nov 2025",
  clients: "10,000+",
  rating: "4.7 out of 5 from 2,700+ students on Trustpilot",
};

// kinds: brook = a moment from Brook's own video, ai = a generated shot, text = a type card, cta = end card
export const ADS = [
  {
    id: "fIaVd4mU_Io",
    title: "The NEW Way of Dropshipping in 2025",
    views: 95883,
    date: "Dec 2023",
    flag: null,
    hooks: [
      "Dropshipping changed. Most people didn’t notice.",
      "Cheap gadgets got crowded. Here’s what replaced them.",
      "The old dropshipping playbook stopped working.",
    ],
    shots: [
      { s: "0–2s", kind: "brook", t: 0, screen: "Dropshipping changed." },
      { s: "2–5s", kind: "ai", screen: "Same cheap products. Same ads. Everyone.", prompt: "Slow push through a dim warehouse of identical cheap phone cases and fidget toys, dust in light beams, handheld, 35mm" },
      { s: "5–9s", kind: "ai", screen: "Fewer products. Better brands.", prompt: "Golden-hour showroom with a premium outdoor sauna, an e-bike and a home gym, slow dolly, shallow depth of field" },
      { s: "9–12s", kind: "text", screen: "Real suppliers. Real brands." },
      { s: "12–15s", kind: "cta", screen: "Watch the free training" },
    ],
  },
  {
    id: "wugEgJpeuBE",
    title: "$0 to $175,000 in 30 DAYS with Ecommerce (Just copy me)",
    views: 60787,
    date: "Dec 2023",
    flag: "Money number in the hook. Meta often rejects or limits ads that promise income, so the ad keeps the 30-day plan and drops the result.",
    hooks: [
      "Here’s the first 30 days I’d follow from zero.",
      "Day 1 to day 30: what I’d actually do.",
      "If I started over today, this is my first month.",
    ],
    shots: [
      { s: "0–2s", kind: "brook", t: 0, screen: "Day 1." },
      { s: "2–5s", kind: "ai", screen: "Week 1: pick one product worth selling", prompt: "Top-down desk at sunrise, laptop opening to a blank store page, coffee, quick push-in" },
      { s: "5–9s", kind: "ai", screen: "Week 2: talk to real suppliers", prompt: "Warm home office, video call on a laptop showing a furniture showroom, over-the-shoulder, soft daylight" },
      { s: "9–12s", kind: "text", screen: "Weeks 3–4: launch, test, learn" },
      { s: "12–15s", kind: "cta", screen: "Watch the free training" },
    ],
  },
  {
    id: "dw9IQw_GTiE",
    title: "I Tried 137 Dropshipping Winning Products, These Are The Best",
    views: 18136,
    date: "Nov 2023",
    flag: null,
    hooks: [
      "I tested 137 “winning products”. Most weren’t.",
      "Stop scrolling winning product lists. I tested 137.",
      "137 products. Only a few were worth it.",
    ],
    shots: [
      { s: "0–2s", kind: "brook", t: 0, screen: "I tested 137 of them." },
      { s: "2–5s", kind: "ai", screen: "Most looked the same", prompt: "Hundreds of plain product boxes stacking into a tall tower on a white studio floor, then toppling in slow motion" },
      { s: "5–9s", kind: "ai", screen: "A few were worth it", prompt: "One premium product on a black plinth under a single spotlight, everything else fades to darkness, macro detail" },
      { s: "9–12s", kind: "brook", t: 60, screen: "Here’s how to spot them" },
      { s: "12–15s", kind: "cta", screen: "Watch the free training" },
    ],
  },
  {
    id: "8djQjIb3mqk",
    title: "The Best Dropshipping Product Research Method for 2025",
    views: 16814,
    date: "Dec 2023",
    flag: null,
    hooks: [
      "Stop guessing what to sell.",
      "How I pick a product before spending on ads.",
      "Your product is the ad. Pick it first.",
    ],
    shots: [
      { s: "0–2s", kind: "brook", t: 0, screen: "Stop guessing what to sell." },
      { s: "2–5s", kind: "ai", screen: "Guessing gets expensive", prompt: "Over-the-shoulder at 2am, someone scrolling endless product listings, blue screen light on the face, shallow focus" },
      { s: "5–9s", kind: "text", screen: "Price. Margin. A supplier you can call." },
      { s: "9–12s", kind: "brook", t: 90, screen: "The method, step by step" },
      { s: "12–15s", kind: "cta", screen: "Watch the free training" },
    ],
  },
  {
    id: "YEr6EWrjN7s",
    title: "Best A.I. Online Business For BEGINNERS (2025)",
    views: 15200,
    date: "Jan 2025",
    flag: null,
    hooks: [
      "No warehouse. No inventory. Here’s the model.",
      "The beginner business I’d start with AI today.",
      "You don’t need a garage full of boxes.",
    ],
    shots: [
      { s: "0–2s", kind: "brook", t: 825, screen: "No inventory." },
      { s: "2–5s", kind: "ai", screen: "No garage full of boxes", prompt: "One continuous shot: a cluttered garage full of cardboard boxes dissolves into a bright, tidy home office" },
      { s: "5–9s", kind: "text", screen: "The supplier ships. You run the store." },
      { s: "9–12s", kind: "ai", screen: "AI does the busywork", prompt: "Laptop on a kitchen table writing product descriptions on screen, steam rising from a coffee mug, morning light" },
      { s: "12–15s", kind: "cta", screen: "Watch the free training" },
    ],
  },
  {
    id: "tdNmS5b5W48",
    title: "how i make $3.2m/month with AI meta ads",
    views: 10934,
    date: "Oct 2025",
    flag: "Revenue number in the hook. The ad leads with the AI part instead, which is the real reason to stop scrolling.",
    hooks: [
      "This ad was made with AI. So is the next shot.",
      "Every shot after this one is AI.",
      "What if your B-roll didn’t need a camera?",
    ],
    shots: [
      { s: "0–2s", kind: "brook", t: 0, screen: "Every shot after this is AI." },
      { s: "2–5s", kind: "ai", screen: "No studio", prompt: "Hyper-real product commercial: a luxury espresso machine slowly rotating, steam, macro lens, dark marble" },
      { s: "5–9s", kind: "ai", screen: "No shoot day", prompt: "The same espresso machine in three different kitchens, match cuts on the same angle: Scandinavian, Tuscan, loft" },
      { s: "9–12s", kind: "text", screen: "Just the product, and a good idea." },
      { s: "12–15s", kind: "cta", screen: "Watch the free training" },
    ],
  },
];

export const FORMATS = [
  { k: "9:16", label: "Reels & Shorts", ar: "9 / 16" },
  { k: "4:5", label: "Feed", ar: "4 / 5" },
  { k: "1:1", label: "Square", ar: "1 / 1" },
];
