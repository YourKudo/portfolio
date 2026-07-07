import { H2, P, S, EM, UL } from "../components/caseStudy";

// Medium-length (~3 min) product / go-to-market case study for the Matiks USA
// Market Expansion (Tech GC'26 case competition). The full slide deck is linked
// at the bottom (deck.pdf). A Google Doc version also exists:
// https://docs.google.com/document/d/1DYuixt8eimFuPRK7yQq6xjzu6IJ6zYch3iMRqdkJ_TU/edit
const META = ["~3 min read", "Tech GC'26 · IIT Roorkee × Matiks"];

const stats = [
  { value: "$21.3B", label: "US game-based learning market by 2030" },
  { value: "$150K", label: "total 6-month budget cap" },
  { value: "~106K", label: "projected users — beats the 100K target" },
  { value: "~$1.2", label: "projected blended CPA" },
];

const channels = [
  {
    name: "Schools",
    cohort: "13–17",
    model:
      "A B2B \"Academic League\" — teachers assign Matiks as weekly cognitive homework.",
    spend: "~$60K",
    result: "54K users · 35% retention",
  },
  {
    name: "Cafés",
    cohort: "18–23",
    model:
      "An in-café bot with daily leaderboard discount vouchers that drive repeat visits.",
    spend: "~$54K",
    result: "32K users · 15% MAU",
  },
  {
    name: "Corporate",
    cohort: "24–35",
    model: "Office cafeteria leaderboard screens with instant QR-to-play.",
    spend: "~$15K",
    result: "20K users · 40% retention",
  },
];

function Callout({ children }) {
  return (
    <div className="my-8 rounded-r-xl border-l-2 border-cyan-400/60 bg-cyan-400/[0.06] px-5 py-4 text-[1.05rem] leading-8 text-white/80">
      {children}
    </div>
  );
}

function MatiksCaseStudy() {
  return (
    <article className="mt-10">
      {/* ===== HEADER ===== */}
      <header className="mb-12 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300/85">
          Case Competition · Go-to-Market · Growth Strategy
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl">
          Matiks — USA Market Expansion
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">
          A capital-efficient go-to-market strategy for entering the US Mind
          Sports market — 100K users at the lowest possible CPA.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-white/45">
          {META.map((item, index) => (
            <span key={item} className="flex items-center gap-3">
              {index > 0 ? <span aria-hidden="true">·</span> : null}
              {item}
            </span>
          ))}
        </div>
        <p className="mt-2 text-xs text-white/35">
          Team entry with Krish Patel, Parshv Shah &amp; Tapas Gupta
        </p>
      </header>

      {/* ===== STAT STRIP ===== */}
      <div className="mb-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-[1.6rem]">
              {stat.value}
            </p>
            <p className="mt-1.5 text-xs leading-5 text-white/45">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* ===== OVERVIEW ===== */}
      <H2>Overview</H2>
      <P>
        Matiks turns cognitive training — logic, pattern recognition, rapid
        problem-solving — into a competitive, spectator-friendly esport through
        real-time 1v1 duels and creator-led leagues. The brief: take a brand with
        <S> zero US recognition</S> and acquire its first 100,000 active users at
        the lowest possible CPA, while building a growth engine that lasts.
      </P>

      {/* ===== CHALLENGE ===== */}
      <H2>The challenge</H2>
      <P>
        Design a creative, data-driven, capital-efficient market-entry strategy
        under hard constraints:
      </P>
      <UL>
        <li>
          <S>Budget</S> — $150K total for the first 6 months.
        </li>
        <li>
          <S>Targets</S> — 100K registered users and 30K MAU within 12 months.
        </li>
        <li>
          <S>Team</S> — 3–5 growth marketers, no existing US partnerships or
          influencer relationships.
        </li>
        <li>
          <S>Product</S> — no major product changes; the core experience stays
          intact.
        </li>
      </UL>

      {/* ===== INSIGHT ===== */}
      <H2>The insight</H2>
      <P>
        The strategy anchors on one idea: <S>motivation beats demographics.</S>{" "}
        Each age cohort (13–17, 18–22, 23–35) wants something different — so each
        gets its own value proposition, channel, and revenue model.
      </P>
      <P>
        That exposed a clear whitespace: <EM>learning platforms don&apos;t
        compete, and gaming platforms don&apos;t teach.</EM> No US incumbent
        (Prodigy, IXL, Duolingo, Roblox) offers live 1v1 thinking battles with
        real skill progression — Matiks fuses gaming-grade engagement with
        measurable learning depth. The US game-based learning market is projected
        to grow from $5.8B to <S>$21.3B by 2030 (20.4% CAGR)</S>, so entry is
        phased through Tier 1 and Tier 2 tech hubs that hold ~70% of the
        country&apos;s high-net-worth digital users — not a national blitz.
      </P>

      {/* ===== THREE-CHANNEL GTM ===== */}
      <H2>Three-channel GTM</H2>
      <P>
        Each channel is matched to a cohort, its natural habitat, and a
        zero-to-low-ad acquisition loop:
      </P>
      <div className="my-7 grid gap-4 lg:grid-cols-3">
        {channels.map((channel) => (
          <div key={channel.name} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-lg font-semibold text-white">{channel.name}</p>
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-cyan-300/80">
                {channel.cohort}
              </p>
            </div>
            <p className="mt-3 flex-1 text-sm leading-7 text-white/65">{channel.model}</p>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
              <span className="text-white/45">{channel.spend}</span>
              <span className="font-semibold text-white">{channel.result}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ===== GROWTH ENGINE ===== */}
      <H2>Growth engine &amp; metrics</H2>
      <P>
        Retention is built through <S>competition, not campaigns</S> — a funnel
        from TikTok creator challenges (awareness) → school rank codes and
        referral coins (conversion) → city leagues and club points (loyalty).
        Progress is tracked against four North Star metrics: Viral Coefficient
        (K-factor), Weighted Engagement Score, Daily Voucher Redemption Rate, and
        Daily QR Scan-to-Play Ratio.
      </P>
      <P>
        Benchmarks reinforced the playbook: <S>Bhanzu</S> won the US with
        geo-focused, trust-first entry, and <S>BYJU&apos;s</S> scaled by
        leveraging existing networks (Osmo) rather than building from scratch. A
        13-risk matrix scored each threat by impact and probability — the biggest
        (teacher compliance, IT/QR blocks, team burnout) are all solvable with
        incentives, IT whitelisting plus offline modes, and no-code automation.
      </P>

      {/* ===== OUTCOMES ===== */}
      <H2>Projected outcomes</H2>
      <Callout>
        The plan is engineered to clear every constraint:{" "}
        <S>~106K users</S> across three channels (beating the 100K target),{" "}
        <S>~31.7K MAU</S> (above the 30K goal), on <S>~$129K spend</S> — under the
        $150K cap, at a blended CPA of <S>~$1.2</S>.
      </Callout>

      {/* ===== DECK CTA ===== */}
      <section className="mt-16 border-t border-white/10 pt-10">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/35">
          The full deck
        </p>
        <p className="mt-3 max-w-2xl text-base leading-8 text-white/65">
          The complete strategy — market sizing, competitor gap analysis,
          per-channel cost breakdowns, the risk matrix, and the phased roadmap —
          lives in the deck below.
        </p>

        <a
          href="/case-studies/matiks/deck.pdf"
          target="_blank"
          rel="noreferrer"
          className="group mt-6 block overflow-hidden rounded-[1.25rem] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.38)]"
        >
          <img
            src="/case-studies/matiks/cover.png"
            alt="Matiks USA Market Expansion — strategy deck cover"
            loading="lazy"
            className="block w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </a>

        <a
          href="/case-studies/matiks/deck.pdf"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_18px_34px_rgba(255,255,255,0.16)]"
        >
          View the full strategy deck
          <span aria-hidden="true">→</span>
        </a>
      </section>
    </article>
  );
}

export default MatiksCaseStudy;
