import { useEffect, useRef, useState } from "react";
import SmartPhoto from "./SmartPhoto";

// "The journey so far" — a horizontal timeline. On desktop, vertical scroll is
// translated into the cards sliding right-to-left (the section pins while you
// scroll through it). On mobile or with reduced-motion, it falls back to a
// normal horizontal swipe row.
//
// Edit dates / bullet copy below freely. Optional company logos live in
// /public/images/journey/ and fall back to a monogram badge until added.
const journey = [
  {
    company: "IIT Roorkee",
    role: "B.Tech, Geological Technology",
    location: "Roorkee, IN",
    date: "2023 — Present",
    monogram: "IR",
    logo: "/images/journey/iit-roorkee.png",
    accent: "from-cyan-400 to-blue-500",
    tone: "emerald",
    points: [
      "B.Tech in Geological Technology — focus on data-driven applications and AI in geosciences.",
      "Explored product management, AI systems, and analytics-driven decision making.",
      "Built side projects spanning data, AI, and product thinking.",
    ],
  },
  {
    company: "Nailit",
    role: "Founder's Office",
    location: "Remote",
    date: "Current",
    monogram: "Na",
    logo: "/images/journey/nailit.png",
    accent: "from-violet-500 to-fuchsia-500",
    tone: "cyan",
    points: [
      "Working in the founder's office across product, growth, and operations.",
      "Driving cross-functional initiatives for an early-stage team.",
      "Turning ambiguous problems into shipped product decisions.",
    ],
  },
  {
    company: "DGTLMART",
    role: "Business Development Intern",
    location: "Remote",
    date: "Past",
    monogram: "DM",
    logo: "/images/journey/dgtlmart.png",
    accent: "from-amber-400 to-orange-500",
    tone: "slate",
    points: [
      "Drove business development — outreach, partnerships, and lead generation.",
      "Supported growth and client-engagement initiatives.",
    ],
  },
];

const toneStyles = {
  emerald: "bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.6)]",
  cyan: "bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.6)]",
  slate: "bg-slate-400 shadow-[0_0_14px_rgba(148,163,184,0.5)]",
};

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
      <path
        d="M12 21s7-5.686 7-11a7 7 0 1 0-14 0c0 5.314 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function JourneyCard({ item }) {
  const dot = toneStyles[item.tone] ?? toneStyles.slate;

  return (
    <div className="w-[320px] shrink-0 sm:w-[400px]">
      {/* Date pin */}
      <div className="flex flex-col items-start pl-6">
        <span className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-slate-700 shadow-[0_10px_24px_rgba(0,0,0,0.3)]">
          {item.date}
        </span>
        <span className="ml-5 mt-1.5 h-5 w-px bg-white/25" />
        <span className={`-mt-1 ml-[15px] h-3.5 w-3.5 rounded-full ring-4 ring-white/10 ${dot}`} />
      </div>

      {/* Card */}
      <div className="mt-3 rounded-[1.5rem] bg-white p-6 text-slate-900 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${item.accent} text-sm font-semibold text-white ring-1 ring-black/5`}
          >
            <SmartPhoto
              src={item.logo}
              alt={`${item.company} logo`}
              className="h-full w-full object-cover"
              fallback={<span>{item.monogram}</span>}
            />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold tracking-[-0.01em] text-slate-900">
              {item.role}
            </h3>
            <p className="mt-0.5 text-sm text-slate-500">{item.company}</p>
          </div>
          <span className="ml-auto flex shrink-0 items-center gap-1 text-xs font-medium text-slate-400">
            <LocationIcon />
            {item.location}
          </span>
        </div>

        <ul className="mt-5 space-y-3">
          {item.points.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-7 text-slate-600">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function JourneyHeader() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 text-center">
      <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
        the journey so far
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-white/60">
        From IIT Roorkee to a founder&apos;s office to business development — the
        path so far.
      </p>
    </div>
  );
}

function JourneyTimeline() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [maxScroll, setMaxScroll] = useState(0);
  const [vh, setVh] = useState(() =>
    typeof window !== "undefined" ? window.innerHeight : 0
  );
  const [x, setX] = useState(0);

  // Enable the pinned slide on desktop only (and respect reduced motion).
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const decide = () => setEnabled(!mq.matches && window.innerWidth >= 1024);
    decide();
    window.addEventListener("resize", decide);
    mq.addEventListener("change", decide);
    return () => {
      window.removeEventListener("resize", decide);
      mq.removeEventListener("change", decide);
    };
  }, []);

  // Measure how far the track must travel (spacers guarantee it always exceeds
  // the viewport, so the slide triggers at any desktop width).
  useEffect(() => {
    if (!enabled) {
      setMaxScroll(0);
      setX(0);
      return undefined;
    }
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setVh(window.innerHeight);
      setMaxScroll(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [enabled]);

  // Drive horizontal translate from vertical scroll progress through the section.
  useEffect(() => {
    if (!enabled) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;
        const scrollable = section.offsetHeight - window.innerHeight;
        const progress =
          scrollable > 0
            ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / scrollable))
            : 0;
        setX(-progress * maxScroll);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [enabled, maxScroll]);

  // Fallback: simple horizontal swipe row (mobile / reduced motion).
  if (!enabled) {
    return (
      <section className="py-16 sm:py-20">
        <JourneyHeader />
        <div className="mt-12 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div ref={trackRef} className="flex w-max items-start gap-6 px-6">
            {journey.map((item) => (
              <JourneyCard key={item.company} item={item} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} style={{ height: `${vh + maxScroll}px` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-10">
        <JourneyHeader />
        <div
          ref={trackRef}
          className="mt-12 flex w-max items-start gap-6 will-change-transform"
          style={{ transform: `translate3d(${x}px, 0, 0)` }}
        >
          <div aria-hidden="true" className="w-[20vw] shrink-0" />
          {journey.map((item) => (
            <JourneyCard key={item.company} item={item} />
          ))}
          <div aria-hidden="true" className="w-[40vw] shrink-0" />
        </div>
      </div>
    </section>
  );
}

export default JourneyTimeline;
