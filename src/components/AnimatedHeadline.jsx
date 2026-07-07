// AnimatedHeadline / GlowText
// Renders the two-line headline with every letter as its own <span> so each can
// react independently on hover, plus animated "highlighter" underlines that draw
// in left -> right on load. Colors come from the --hero-accent-* CSS variables.

// A single hoverable letter. On hover it fills with `color` (the word's accent),
// lifts, scales up, and gets a soft matching halo.
function Letter({ char, color }) {
  // Render spaces as fixed-width gaps so words don't collapse and the space
  // itself isn't an awkward hover target.
  if (char === " ") {
    return <span className="inline-block w-[0.26em]" aria-hidden="true" />;
  }

  return (
    <span
      className="inline-block cursor-default transition-[transform,color,text-shadow] duration-150 ease-out will-change-transform hover:-translate-y-[0.03em] hover:scale-[1.1] hover:[color:var(--c)] hover:[text-shadow:0_0_24px_var(--c)]"
      style={{ "--c": color }}
    >
      {char}
    </span>
  );
}

// A word, optionally with a drawn-in underline bar beneath it.
function Word({ text, color, underline, delay }) {
  return (
    <span className="relative inline-block">
      {[...text].map((char, i) => (
        <Letter key={`${char}-${i}`} char={char} color={color} />
      ))}
      {underline ? (
        <span
          aria-hidden="true"
          className="animate-draw-underline absolute -bottom-[0.04em] left-0 right-0 h-[0.1em] rounded-full"
          style={{ backgroundColor: underline, animationDelay: delay }}
        />
      ) : null}
    </span>
  );
}

function AnimatedHeadline() {
  return (
    <h1 className="select-none text-left font-sans text-[clamp(2.5rem,8vw,9rem)] font-black leading-[0.88] tracking-[-0.04em] text-[color:var(--hero-text)]">
      {/* visually-hidden, screen-reader-friendly version */}
      <span className="sr-only">Vidhan&apos;s playground</span>

      <span aria-hidden="true" className="block">
        {/* the name fills to pure white on hover; the accent words fill to their color */}
        <Word text="Vidhan's" color="#ffffff" />
        <span className="inline-block w-[0.26em]" />
        <Word
          text="play"
          color="var(--hero-accent-1)"
          underline="var(--hero-accent-1)"
          delay="0.5s"
        />
      </span>
      <span aria-hidden="true" className="block">
        <Word
          text="ground"
          color="var(--hero-accent-2)"
          underline="var(--hero-accent-2)"
          delay="0.8s"
        />
      </span>
    </h1>
  );
}

export default AnimatedHeadline;
