import AnimatedHeadline from "./AnimatedHeadline";
import FloatingCard from "./FloatingCard";
import { heroCards } from "../data/heroCards";

// Full-viewport "playground" hero: a dark, dotted-grid stage with floating
// app-cards framing a giant per-letter-glowing headline.
function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[radial-gradient(125%_125%_at_50%_0%,var(--hero-bg-1)_0%,var(--hero-bg-2)_55%,#08080c_100%)] px-6 py-28"
    >
      {/* Dotted-grid texture (masked so it fades toward the edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(125%_100%_at_50%_30%,black,transparent_85%)]"
      />

      {/* Bottom fade so the hero blends seamlessly into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-44 bg-gradient-to-b from-transparent to-[#07090d]"
      />

      {/* Floating brand cards (scattered around the edges) */}
      {heroCards.map((card) => (
        <FloatingCard key={card.name} card={card} />
      ))}

      {/* Center content */}
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
        {/* Availability pill */}
        <span className="mb-9 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[color:var(--hero-muted)] backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
          Available for work · 2026
        </span>

        {/* Headline — centered block, left-aligned text so both lines share an edge */}
        <div className="flex w-full justify-center">
          <AnimatedHeadline />
        </div>

        {/* Description */}
        <p className="mt-9 max-w-[600px] text-base leading-7 text-[color:var(--hero-muted)] sm:text-lg">
          Product &amp; visual designer. I work across research, design systems, and
          the screens nobody else wants to ship. Click{" "}
          <a
            href="#work"
            className="font-semibold text-[color:var(--hero-accent-1)] underline decoration-2 underline-offset-4 [text-decoration-color:var(--hero-accent-1)]"
          >
            play
          </a>{" "}
          for visual work, or{" "}
          <a
            href="#about"
            className="font-semibold text-[color:var(--hero-accent-2)] underline decoration-2 underline-offset-4 [text-decoration-color:var(--hero-accent-2)]"
          >
            ground
          </a>{" "}
          for products.
        </p>

        {/* Scroll cue */}
        <div className="mt-14 flex flex-col items-center gap-3 text-[color:var(--hero-muted)]">
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.3em]">
            Scroll
          </span>
          <span className="h-10 w-px bg-gradient-to-b from-white/35 to-transparent" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
