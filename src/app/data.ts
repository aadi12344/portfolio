// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to personalize your site. Everything the site
//  displays comes from here — change the text, add projects, etc.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Aaditya Mathur",
  // The rotating words after "I build" in the hero
  roles: ["AI agents", "scalable systems", "LLM products", "full-stack apps"],
  tagline:
    "Full-Stack Developer & AI Product Builder. Founding team member of the Maya AI platform — I build scalable systems, integrate LLMs, and turn business problems into elegant products.",
  email: "aadityamathur1077@gmail.com",
  phone: "+91 88260 19356",
  location: "Delhi, India",
  availability: "Open to full-time SDE & AI Engineering roles from 2026.",
  socials: {
    github: "https://github.com/Vishnu-AIR",
    linkedin: "https://www.linkedin.com/in/aaditya-m-336b59257/",
  },
};

export const services = [
  {
    icon: "🤖",
    title: "AI / LLM Engineering",
    description:
      "LLM-driven agent pipelines with tool-calling, memory, RAG, and chain-of-thought routing.",
  },
  {
    icon: "⚡",
    title: "Full-Stack Development",
    description:
      "End-to-end apps with React, Next.js, Node.js, Django & Flask — built to scale.",
  },
  {
    icon: "🏗️",
    title: "System Architecture",
    description:
      "Event-driven microservices, WebSocket realtime, Redis pub/sub, and horizontal scaling.",
  },
  {
    icon: "🚀",
    title: "Product Development",
    description:
      "From vision to launch — translating business requirements into shipped products.",
  },
];

export const projects = [
  {
    title: "Maya by Meshly",
    category: "Agentic AI Platform · Founding Team",
    description:
      "Autonomous multi-step workflow platform (lead capture → qualification → follow-up) with zero human intervention. Onboarded 3.5L+ customers within 2 weeks; sub-300ms latency at peak load.",
    gradient: "from-fuchsia-500 to-purple-600",
    link: "https://www.linkedin.com/in/aaditya-m-336b59257/",
  },
  {
    title: "TradingTiers",
    category: "Finance Education Platform",
    description:
      "Backend infrastructure with WebSocket pub/sub messaging and advanced SQL reporting; cut data-fetch latency by 20% with real-time engagement dashboards.",
    gradient: "from-emerald-500 to-teal-500",
    link: "https://tradingtiers.com",
  },
  {
    title: "BondBridge",
    category: "Social Media App · Node.js",
    description:
      "Full-stack social app with real-time notifications and instant search. Achieved a 95+ Lighthouse score and sub-200ms search latency.",
    gradient: "from-sky-500 to-indigo-500",
    link: "https://bondbridge.online",
  },
  {
    title: "AI Skin Analysis App",
    category: "Flutter · Node.js · Python",
    description:
      "Integrated an AI detection model at 93% accuracy; reduced API response time by 80% via async processing and intelligent caching. Boosted app ratings by 30%.",
    gradient: "from-pink-500 to-rose-500",
    link: "#",
  },
  {
    title: "Video Calling WebApp",
    category: "Django · WebRTC · PostgreSQL",
    description:
      "Architected the signaling server and media-relay infrastructure; reduced round-trip time by 20% via connection pooling and query optimization.",
    gradient: "from-amber-500 to-orange-500",
    link: "#",
  },
  {
    title: "CirclePe Marketplace",
    category: "FinTech · Frontend",
    description:
      "High-performance marketplace for banking partners; cut page load by 40% and automated tenant onboarding across 6+ banking & NBFC partners, reducing manual work by 60%.",
    gradient: "from-violet-500 to-blue-500",
    link: "#",
  },
];

export const experience = [
  {
    role: "Founding Team Member & AI Product Lead",
    company: "Maya by Meshly",
    period: "Agentic AI Platform for Enterprise Automation",
    points: [
      "Architected an autonomous multi-step workflow platform; onboarded 3.5L+ customers within 2 weeks of launch.",
      "Engineered LLM-driven agent pipelines with tool-calling, memory, RAG & CoT routing — cut resolution time by 65% vs. traditional chatbots.",
      "Built a multi-agent orchestration layer (Node.js + Python) with real-time WebSocket comms and sub-300ms latency at peak load.",
      "As 3rd founding member, drove product vision, client onboarding, and the technical roadmap.",
    ],
  },
  {
    role: "Frontend & Web Developer",
    company: "CirclePe",
    period: "FinTech Marketplace for Banking Partners",
    points: [
      "Reduced page load by 40% through lazy loading, code splitting, and CDN optimization.",
      "Automated tenant onboarding across 6+ banking & NBFC partners; cut manual intervention by 60%.",
      "Led data-driven growth initiatives — drove a 35% increase in user acquisition in the first month.",
    ],
  },
];

export const skills = [
  "JavaScript",
  "TypeScript",
  "Python",
  "React.js",
  "Next.js",
  "Node.js",
  "Django",
  "Flask",
  "Flutter",
  "PostgreSQL",
  "Redis",
  "WebRTC",
  "WebSocket",
  "AWS",
  "Google Cloud",
  "LLMs / RAG",
];

// Opens a Gmail compose window addressed to me (falls back to the user's
// default mail app if they're not signed into Gmail in the browser).
export function gmailComposeUrl(
  subject = "Hello Aaditya",
  body = "",
): string {
  const base = "https://mail.google.com/mail/?view=cm&fs=1";
  const to = `&to=${encodeURIComponent(profile.email)}`;
  const su = `&su=${encodeURIComponent(subject)}`;
  const bd = body ? `&body=${encodeURIComponent(body)}` : "";
  return base + to + su + bd;
}
