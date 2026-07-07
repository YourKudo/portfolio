import { useEffect, useRef, useState } from "react";

const skillChips = [
  { label: "Research", className: "left-[4%] top-[10%]", offsetX: -16, offsetY: -10, delay: "0s" },
  { label: "Prototyping", className: "right-[4%] top-[10%]", offsetX: 16, offsetY: -9, delay: "0.8s" },
  { label: "Design Systems", className: "left-[1%] top-1/2 -translate-y-1/2", offsetX: -20, offsetY: 4, delay: "1.4s" },
  { label: "Google Analytics", className: "right-[0%] top-1/2 -translate-y-1/2", offsetX: 20, offsetY: 5, delay: "2s" },
  { label: "UI/UX", className: "bottom-[10%] left-[10%]", offsetX: -12, offsetY: 14, delay: "1.1s" },
  { label: "Animations", className: "bottom-[10%] right-[8%]", offsetX: 14, offsetY: 16, delay: "1.8s" },
];

// Concentric rings, each sized to fit fully inside the orbit box (no clipping).
// [base px, sm px]
const rings = [
  { base: 140, sm: 280, border: "border-white/15" },
  { base: 240, sm: 440, border: "border-white/10" },
  { base: 330, sm: 580, border: "border-white/[0.07]" },
  { base: 390, sm: 660, border: "border-white/5" },
];

function SkillsOrbit() {
  const sectionRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });
  const [visible, setVisible] = useState(false);

  // Reveal/scale the orbit in as it scrolls into view (hero -> skills transition).
  useEffect(() => {
    const element = sectionRef.current;
    if (!element) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleMove = (event) => {
    const element = sectionRef.current;
    if (!element) {
      return;
    }
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y, active: true });
  };

  const resetPointer = () => setPointer({ x: 0, y: 0, active: false });

  return (
    <section
      ref={sectionRef}
      className="relative z-10 -mt-[10vh] overflow-hidden bg-transparent px-6 py-10 text-white sm:py-14"
      onMouseMove={handleMove}
      onMouseLeave={resetPointer}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="relative mx-auto flex min-h-[440px] max-w-[980px] items-center justify-center sm:min-h-[680px]">
          {/* Rings + center glow — sit behind the text */}
          <div
            className={`absolute inset-0 transition-all duration-[1100ms] ease-out ${
              visible ? "scale-100 opacity-100" : "scale-95 opacity-0"
            }`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,124,246,0.12),transparent_42%)]" />
            {rings.map((ring) => (
              <div
                key={ring.base}
                style={{ "--s": `${ring.base}px`, "--sm": `${ring.sm}px` }}
                className={`absolute left-1/2 top-1/2 h-[var(--s)] w-[var(--s)] -translate-x-1/2 -translate-y-1/2 rounded-full border sm:h-[var(--sm)] sm:w-[var(--sm)] ${ring.border}`}
              />
            ))}
          </div>

          {/* Heading — centered, over the orbit */}
          <div
            className={`relative z-10 max-w-lg text-center transition-all duration-700 ease-out ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <p className="text-sm uppercase tracking-[0.24em] text-white/55">Core Skills</p>
            <h2 className="mx-auto mt-5 max-w-lg text-3xl font-semibold leading-[1.2] tracking-[-0.04em] text-white/70 sm:text-4xl lg:text-[2.9rem]">
              I build product systems across
              <span className="text-white"> strategy, AI, analytics, prototyping, </span>
              research, and execution with clarity at every layer.
            </h2>
          </div>

          {/* Floating chips (desktop) — orbit around the text */}
          {skillChips.map((chip) => {
            const translateX = pointer.x * chip.offsetX;
            const translateY = pointer.y * chip.offsetY;
            return (
              <div
                key={chip.label}
                className={`absolute z-20 hidden lg:block ${chip.className}`}
                style={{ transform: `translate(${translateX}px, ${translateY}px)` }}
              >
                <div
                  className={`animate-float-chip rounded-full border border-white/10 px-5 py-3 text-lg font-semibold tracking-[-0.03em] text-white/85 shadow-[0_18px_40px_rgba(0,0,0,0.25)] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:text-white ${
                    pointer.active ? "bg-white/[0.1] text-white" : "bg-white/[0.06]"
                  }`}
                  style={{ animationDelay: chip.delay }}
                >
                  {chip.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Chips row (mobile / tablet) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 lg:hidden">
          {skillChips.map((chip) => (
            <span
              key={chip.label}
              className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white/85 backdrop-blur-sm"
            >
              {chip.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsOrbit;
