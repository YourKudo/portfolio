import {
  siGooglegemini,
  siClaude,
  siBehance,
  siGithub,
  siYoutube,
  siSpotify,
  siNotebooklm,
} from "simple-icons";
import openaiLogo from "../assets/stack/openai-logo.png";

// ─────────────────────────────────────────────────────────────────────────────
// Floating hero cards. Edit freely:
//   label   – tiny uppercase tag shown above the name
//   name    – app name
//   url     – opens in a new tab (PUT YOUR REAL PROFILE URLS HERE)
//   icon    – a simple-icons object (gives the brand SVG path + brand hex)
//   img     – OR a PNG logo (used for ChatGPT, since OpenAI isn't in simple-icons)
//   color   – tile background (defaults to the brand hex)
//   pos     – Tailwind absolute-position + responsive visibility classes
//   rot     – resting rotation in degrees (-8…+8) for the tossed look
//   dur     – float loop duration (seconds); delay – float start offset
// Visibility tiers: md:block (tablet+), lg:block (laptop+), xl:block (desktop).
// Mobile hides all cards to keep the headline clean.
// ─────────────────────────────────────────────────────────────────────────────
export const heroCards = [
  {
    label: "LISTEN",
    name: "Spotify",
    url: "https://open.spotify.com",
    icon: siSpotify,
    pos: "left-[22%] top-[7%] hidden md:block",
    rot: -2,
    dur: 7,
    delay: 0,
  },
  {
    label: "REASON",
    name: "Claude",
    url: "https://claude.ai",
    icon: siClaude,
    pos: "right-[16%] top-[9%] hidden md:block",
    rot: 6,
    dur: 7.2,
    delay: 0.8,
  },
  {
    label: "WATCH",
    name: "YouTube",
    url: "https://youtube.com",
    icon: siYoutube,
    pos: "left-[5%] top-[18%] hidden lg:block",
    rot: 5,
    dur: 7,
    delay: 0.4,
  },
  {
    label: "NOTES",
    name: "NotebookLM",
    url: "https://notebooklm.google.com",
    icon: siNotebooklm,
    pos: "right-[5%] top-[26%] hidden lg:block",
    rot: -6,
    dur: 6.9,
    delay: 1.1,
  },
  {
    label: "CODE",
    name: "GitHub",
    url: "https://github.com",
    icon: siGithub,
    pos: "left-[5%] top-[45%] hidden md:block",
    rot: -6,
    dur: 7.5,
    delay: 0.2,
  },
  {
    label: "ASK",
    name: "ChatGPT",
    url: "https://chatgpt.com",
    img: openaiLogo, // OpenAI isn't in simple-icons; uses your PNG asset
    color: "#ffffff",
    pos: "right-[3%] top-[47%] hidden md:block",
    rot: 5,
    dur: 6.2,
    delay: 0.9,
  },
  {
    label: "DESIGN",
    name: "Behance",
    url: "https://www.behance.net",
    icon: siBehance,
    pos: "left-[9%] top-[70%] hidden lg:block",
    rot: 7,
    dur: 7.8,
    delay: 0.5,
  },
  {
    label: "SEARCH",
    name: "Gemini",
    url: "https://gemini.google.com",
    icon: siGooglegemini,
    pos: "right-[12%] top-[70%] hidden lg:block",
    rot: -7,
    dur: 6.0,
    delay: 1.3,
  },
];
