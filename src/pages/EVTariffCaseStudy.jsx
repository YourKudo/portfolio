import { CaseFigure, H2, P, S, EM, Code, UL, OL } from "../components/caseStudy";

// Full custom case study for "Dynamic EV Charging Tariffs" (EV Tariff) — a Data
// project. Rendered by ProjectDetail.jsx inside the shared page shell.
// Drop images into: public/case-studies/ev-tariff/
//   architecture.png, chart-01-hourly.png, chart-04-distribution.png,
//   chart-10-revenue.png, chart-11-feature-importance.png,
//   chart-12-sensitivity.png, chart-13-monitoring.png

const META = ["~7 min read", "Python · LightGBM · pandas · scikit-learn · matplotlib"];

const stats = [
  { value: "R² 0.957", label: "demand forecast on held-out test" },
  { value: "+38%", label: "over a naive baseline" },
  { value: "8×", label: "revenue variance under flat pricing" },
  { value: "+11%", label: "off-peak sessions from dynamic rates" },
];

const links = [
  {
    label: "GitHub Repo",
    href: "https://github.com/yourname/ev-tariff-agents",
    external: true,
  },
  {
    label: "Full Write-up (PDF)",
    href: "/case-studies/ev-tariff/project-reference.pdf",
    external: false,
  },
];

function Callout({ children }) {
  return (
    <div className="my-8 rounded-r-xl border-l-2 border-cyan-400/60 bg-cyan-400/[0.06] px-5 py-4 text-[1.05rem] leading-8 text-white/80">
      {children}
    </div>
  );
}

function EVTariffCaseStudy() {
  return (
    <article className="mt-10">
      {/* ===== HEADER ===== */}
      <header className="mb-12 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300/85">
          Machine Learning · Time Series · Dynamic Pricing
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl">
          Pricing EV Chargers With Three AI Agents
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">
          How I replaced flat EV charging rates with a system that forecasts
          demand, sets dynamic prices, and learns from what actually happens —
          across two completely different charging networks.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-white/45">
          {META.map((item, index) => (
            <span key={item} className="flex items-center gap-3">
              {index > 0 ? <span aria-hidden="true">·</span> : null}
              {item}
            </span>
          ))}
        </div>
      </header>

      {/* ===== HERO IMAGE ===== */}
      <CaseFigure
        priority
        src="/case-studies/ev-tariff/architecture.png"
        alt="Three-agent architecture with a feedback loop"
        caption="Three agents working in sequence — forecast, price, monitor — with a feedback loop that lets the system improve over time."
      />

      {/* ===== STAT STRIP ===== */}
      <div className="my-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <p className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-[1.6rem]">
              {stat.value}
            </p>
            <p className="mt-1.5 text-xs leading-5 text-white/45">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* ===== WHY THIS PROBLEM ===== */}
      <H2>Why this problem caught my eye</H2>
      <P>
        Most EV charging networks charge one flat rate all day long. It&apos;s
        simple, but it quietly wastes both money and capacity. A charger sitting
        empty at 3 PM and another one overflowing at 6 PM are priced exactly the
        same — even though one operator is desperate for customers and the other
        is turning them away.
      </P>
      <P>
        Ride-hailing apps figured this out years ago with surge pricing. EV
        charging mostly hasn&apos;t. So I asked a simple question:{" "}
        <EM>
          what if charging prices moved with demand — cheaper when stations are
          quiet, pricier when they&apos;re scarce — and the system kept learning
          from how customers actually responded?
        </EM>
      </P>
      <P>
        That&apos;s a bigger problem than a single model can solve, so I split it
        into three AI agents that work together. One forecasts how busy each
        station will be an hour ahead. One reads that forecast and sets the
        price. The third watches the outcomes and feeds the lessons back.
      </P>

      {/* ===== THE DATA ===== */}
      <H2>Two networks that behave nothing alike</H2>
      <P>
        I worked with two real-world datasets, and the fact that they&apos;re so
        different turned out to be the most interesting part of the whole
        project:
      </P>
      <UL>
        <li>
          <S>ACN-Data (Caltech)</S> — a workplace network. 14,971 charging
          sessions over 8 months in 2018.
        </li>
        <li>
          <S>UrbanEV (Shenzhen)</S> — a public network. 247 stations and 2.13
          million 5-minute readings over 30 days in 2022.
        </li>
      </UL>
      <P>
        The trickiest early decision was making them comparable at all. An ACN
        &ldquo;station&rdquo; is a single dual-outlet charger, but a UrbanEV
        &ldquo;station&rdquo; is a whole facility with up to 382 plugs. If
        I&apos;d modeled them the same way, the comparison would&apos;ve been
        nonsense. So I aggregated Caltech to the site level — treating the whole
        campus as one virtual station with a capacity of 50 — so both networks
        finally spoke the same language: hourly utilization. The unified dataset
        came out to <S>183,478 rows</S>.
      </P>

      {/* ===== EDA ===== */}
      <H2>What the data showed before any modeling</H2>
      <P>
        Before building anything, I spent real time just looking at the data.
        Three findings ended up shaping every decision after.
      </P>

      <P>
        <S>The two networks are mirror images.</S> Caltech peaks at 5 PM as
        people finish work and top up before driving home. Shenzhen peaks
        overnight as cars charge while parked at home. One tariff schedule could
        never serve both of them well.
      </P>
      <CaseFigure
        src="/case-studies/ev-tariff/chart-01-hourly.png"
        alt="Hourly utilization curves showing inverse patterns between the two sites"
        caption="Caltech (workplace) peaks in the evening; Shenzhen (public) peaks overnight. Completely inverse demand patterns."
      />

      <P>
        <S>Off-peak is the bigger lever.</S> Only about 0.6% of all
        station-hours are busy enough to justify a surge price. But 60% are quiet
        enough to discount. The real opportunity isn&apos;t charging more during
        rush hour — it&apos;s filling empty chargers the rest of the day.
      </P>
      <CaseFigure
        src="/case-studies/ev-tariff/chart-04-distribution.png"
        alt="Distribution of utilization showing most station-hours sit in the low range"
        caption="Most station-hours sit well below the surge threshold. Discounting idle capacity is where the volume is."
      />

      <P>
        <S>Flat pricing already hides huge variance.</S> Under a single ₹15 rate,
        revenue per session already swings 8× between the 10th and 90th
        percentile. Dynamic pricing doesn&apos;t create that variance — it just
        lets the operator finally see it and respond.
      </P>
      <CaseFigure
        src="/case-studies/ev-tariff/chart-10-revenue.png"
        alt="Revenue per session distribution under flat pricing showing a wide spread"
        caption="Even under one flat rate, sessions vary 8× in revenue. The variance is already there — flat pricing just can't act on it."
      />

      {/* ===== ARCHITECTURE ===== */}
      <H2>How I structured the project</H2>
      <P>
        I broke the work into six phases, each one producing a clean intermediate
        artifact the next phase could consume. That meant I could iterate on the
        pricing logic without re-running the whole data pipeline every time.
      </P>
      <OL>
        <li>
          <S>Data pipeline</S> — parse both raw datasets, aggregate to hourly,
          and stack them into one unified panel of 183,478 rows.
        </li>
        <li>
          <S>Feature engineering</S> — lag features, acceleration, rolling stats,
          and cyclical time encodings. 141,814 rows after dropping the one-week
          warm-up each station needs.
        </li>
        <li>
          <S>Exploratory analysis</S> — the charts above, each tied to a concrete
          pricing implication.
        </li>
        <li>
          <S>Demand Agent</S> — a LightGBM model forecasting utilization one hour
          ahead.
        </li>
        <li>
          <S>Tariff Agent</S> — a rule engine that turns forecasts into prices.
        </li>
        <li>
          <S>Monitoring Agent</S> — tracks outcomes over time and closes the
          feedback loop.
        </li>
      </OL>

      {/* ===== DEMAND AGENT ===== */}
      <H2>Agent 1 — Forecasting demand (and a bug I&apos;m glad I caught)</H2>
      <P>
        The first agent is a LightGBM model that predicts each station&apos;s
        utilization one hour ahead, then derives three things the pricing agent
        needs: the predicted utilization, a congestion flag, and the expected
        energy demand.
      </P>
      <P>
        It landed at <S>R² = 0.957 on held-out test data</S>, beating a naive
        &ldquo;tomorrow looks like today&rdquo; baseline by 38%. But the part
        I&apos;m actually proud of isn&apos;t the score — it&apos;s how I got
        there.
      </P>
      <P>
        My first run scored <S>R² = 0.998</S>, which is suspiciously perfect.
        Real-world forecasting almost never looks that clean, so instead of
        celebrating I went digging. It turned out two of my input features were
        secretly derivatives of the exact thing I was trying to predict — the
        model wasn&apos;t learning, it was doing algebra and reading the answer
        straight off its inputs.
      </P>
      <P>
        I pulled those two features out. The score dropped to a realistic 0.953,
        and after adding acceleration features (which capture whether demand is
        rising or falling) it climbed back to 0.957 — this time honestly.
        Catching that leak was far more satisfying than the number itself.
      </P>
      <CaseFigure
        src="/case-studies/ev-tariff/chart-11-feature-importance.png"
        alt="Feature importance chart showing lag features dominate the model"
        caption="After the fix, the model leans on sensible signals — last hour's usage, same hour last week, and time of day. No more leakage."
      />

      {/* ===== TARIFF AGENT ===== */}
      <H2>Agent 2 — Turning forecasts into prices</H2>
      <P>
        The second agent isn&apos;t a model — it&apos;s a rule engine, and
        that&apos;s a deliberate choice. No historical data exists showing how
        these customers react to price changes, so training a model to
        &ldquo;learn&rdquo; pricing would just be inventing a relationship.
        Instead I encoded the economic logic directly:
      </P>
      <pre className="mb-5 overflow-x-auto rounded-[1rem] border border-white/10 bg-white/[0.04] p-4 font-mono text-sm leading-7 text-cyan-100/90">
        {`predicted utilization > 80%  →  surge     →  ₹19.50
predicted utilization < 30%  →  discount  →  ₹12.00
otherwise                    →  baseline  →  ₹15.00`}
      </pre>
      <P>
        To estimate how customers would respond, I needed price elasticity — how
        much demand shifts when the price moves. Since the true value is unknown,
        I refused to guess a single number. Instead I swept across a plausible
        range and reported how the results change, so nothing hinges on one
        invisible assumption.
      </P>
      <CaseFigure
        src="/case-studies/ev-tariff/chart-12-sensitivity.png"
        alt="Revenue and utilization across a range of elasticity assumptions"
        caption="Rather than assume one elasticity, I show how revenue and utilization move across the whole plausible range."
      />
      <Callout>
        The honest result: under the rules as written, <S>utilization rises about
        4% and off-peak sessions rise 11%, at a modest 3.6% revenue cost.</S> The
        rules optimize for operational health, not pure revenue — a tunable
        trade-off, not a failure. I kept them transparent rather than quietly
        tuning the numbers to look better than they are.
      </Callout>

      {/* ===== MONITORING AGENT ===== */}
      <H2>Agent 3 — Watching and learning</H2>
      <P>
        The third agent slices the outcomes into weekly or daily episodes and
        tracks three KPIs over time: how much wait time dropped at peak hours,
        how customers actually responded to the new prices, and revenue earned
        per unit of energy delivered.
      </P>
      <CaseFigure
        src="/case-studies/ev-tariff/chart-13-monitoring.png"
        alt="KPI trajectories tracked across evaluation episodes"
        caption="Three KPIs tracked episode by episode. In a live system this is the loop that lets the whole thing improve itself."
      />
      <P>
        This is the agent that, in a real deployment, closes the loop. The
        customer response it measures would <EM>replace</EM> the elasticity
        assumption the pricing agent started with. Its prediction errors would
        trigger the demand model to retrain. In my simulation the trajectory
        stays mostly flat because I don&apos;t retrain mid-test — but building the
        measurement infrastructure was the real point.
      </P>

      {/* ===== A THING I GOT WRONG ===== */}
      <H2>A thing I had to walk back</H2>
      <P>
        Partway through the pricing work I caught myself using a specific
        elasticity value and quietly treating it as if it came from the problem
        brief. It didn&apos;t — I&apos;d picked it up from a research paper and
        let it harden into a &ldquo;fact&rdquo; in my own head.
      </P>
      <P>
        When I noticed, I pulled it out entirely and replaced it with the
        sensitivity sweep you saw above. The lesson stuck with me: an assumption
        you can&apos;t measure shouldn&apos;t be dressed up as a given. It&apos;s
        much stronger to say &ldquo;here&apos;s how the answer changes depending
        on this unknown&rdquo; than to pretend the unknown isn&apos;t there.
      </P>

      {/* ===== TAKEAWAYS ===== */}
      <H2>What I took away from this</H2>
      <P>A few things that stuck with me looking back:</P>
      <UL>
        <li>
          <S>Honesty beats a clean number.</S> The leakage bug, the elasticity I
          couldn&apos;t measure, the revenue cost I chose not to hide — a model
          that admits what it doesn&apos;t know is worth more than one that looks
          perfect. That&apos;s the version I&apos;d actually trust to set real
          prices.
        </li>
        <li>
          <S>The analysis mattered more than the model.</S> The finding that
          off-peak is the bigger lever reshaped the entire pricing strategy —
          more than any accuracy gain did.
        </li>
        <li>
          <S>Two datasets are better than one.</S> Building for both a workplace
          and a public network forced every design choice to generalize, instead
          of quietly overfitting to one network&apos;s quirks.
        </li>
        <li>
          <S>A suspiciously good result is a warning, not a win.</S> The R² =
          0.998 that turned out to be a bug taught me to be most skeptical
          exactly when the numbers look their best.
        </li>
      </UL>

      {/* ===== FOOTER ===== */}
      <footer className="mt-16 border-t border-white/10 pt-10">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/35">
          Tools used
        </p>
        <p className="mt-4 text-base leading-8 text-white/65">
          Python, pandas, NumPy, LightGBM, scikit-learn, matplotlib, seaborn,
          PyArrow.
        </p>

        <p className="mt-8 text-sm font-medium uppercase tracking-[0.18em] text-white/35">
          Links
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/85 backdrop-blur-sm transition-colors duration-200 hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              {link.label}
              <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </footer>
    </article>
  );
}

export default EVTariffCaseStudy;
