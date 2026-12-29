export const products = [
  {
    id: "starter-pack",
    name: "Starter AI Prompt Pack",
    description: "50 ready-to-use prompts for content, marketing, and productivity. Instant download after purchase.",
    price: 1900, // cents
    priceDisplay: "$19",
    image: "/images/prompt-pack.jpg",
    features: ["50 prompts", "PDF + Notion", "Lifetime access"],
  },
  {
    id: "pro-pack",
    name: "Pro Commerce Toolkit",
    description: "Complete set of templates, workflows, and agent prompts for running a simple AI store.",
    price: 4900,
    priceDisplay: "$49",
    image: "/images/toolkit.jpg",
    features: ["Templates", "Agent prompts", "Setup guides", "Updates"],
  },
  {
    id: "membership",
    name: "Monthly Library Access",
    description: "Access to all current and future packs. Cancel anytime.",
    price: 900,
    priceDisplay: "$9/mo",
    image: "/images/membership.jpg",
    features: ["All packs", "New content monthly", "Community"],
    recurring: true,
  },
];