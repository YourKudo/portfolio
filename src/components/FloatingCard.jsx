// FloatingCard
// A clickable, gently-floating "3D" app card used to frame the hero. Structure
// is three nested layers so transforms never fight each other:
//   outer  – absolute position + responsive visibility (from card.pos)
//   middle – the continuous float bob (animate-float-card, transform: translateY)
//   <a>    – resting rotation + hover lift/scale (transform: rotate/scale)

// Renders the brand mark: a PNG logo (ChatGPT) or a simple-icons SVG path on a
// brand-colored tile.
function BrandMark({ card }) {
  if (card.img) {
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.65rem] bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
        <img src={card.img} alt="" className="h-6 w-6 object-contain" />
      </span>
    );
  }

  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.65rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
      style={{ backgroundColor: card.color ?? `#${card.icon.hex}` }}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden="true">
        <path d={card.icon.path} />
      </svg>
    </span>
  );
}

function FloatingCard({ card }) {
  return (
    <div className={`pointer-events-none absolute z-0 ${card.pos}`}>
      <div
        className="animate-float-card"
        style={{ animationDuration: `${card.dur}s`, animationDelay: `${card.delay}s` }}
      >
        <a
          href={card.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${card.name} — opens in a new tab`}
          style={{ "--r": `${card.rot}deg` }}
          className="pointer-events-auto flex cursor-pointer items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-[linear-gradient(160deg,#23232e_0%,#1a1a22_55%,#15151b_100%)] px-3 py-2.5 shadow-[0_20px_45px_-10px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-transform duration-200 ease-out [transform:rotate(var(--r))] hover:[transform:rotate(calc(var(--r)*0.35))_translateY(-6px)_scale(1.06)] hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-1)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0f]"
        >
          <BrandMark card={card} />
          <span className="pr-1 text-left leading-tight">
            <span className="block text-[0.6rem] font-medium uppercase tracking-[0.16em] text-[color:var(--hero-muted)]">
              {card.label}
            </span>
            <span className="block text-sm font-semibold text-[color:var(--hero-text)]">
              {card.name}
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}

export default FloatingCard;
