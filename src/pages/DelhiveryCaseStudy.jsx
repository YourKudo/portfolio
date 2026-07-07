import { CaseFigure, H2, P, S, EM, Code, UL, OL } from "../components/caseStudy";

// Full custom case study for the "Graph-Based ETA Intelligence" (Delhivery)
// Data project. Rendered by ProjectDetail.jsx inside the shared page shell
// (back link + next-project nav). Drop images into:
//   public/case-studies/delhivery/
// and they will appear automatically; until then each figure shows a
// styled placeholder frame instead of a broken-image icon.

const META = ["~6 min read", "Python · NetworkX · XGBoost · node2vec · Streamlit"];

const modelStats = [
  { name: "OSRM (current)", mae: "190.9 min", acc: "2.7%", best: false },
  { name: "Baseline XGBoost", mae: "74.2 min", acc: "34.9%", best: false },
  { name: "Graph-enhanced", mae: "55.0 min", acc: "45.7%", best: true },
];

const links = [
  {
    label: "GitHub Repo",
    href: "https://github.com/yourname/delhivery-graph-eta",
    external: true,
  },
  {
    label: "Strategy Memo (PDF)",
    href: "/case-studies/delhivery/strategy-memo.pdf",
    external: false,
  },
  {
    label: "Live Dashboard",
    href: "https://your-dashboard-url.streamlit.app",
    external: true,
  },
];

function DelhiveryCaseStudy() {
  return (
    <article className="mt-10">
      {/* ===== HEADER ===== */}
      <header className="mb-12 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300/85">
          Data Science · Graph ML · Logistics
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl">
          Fixing Delivery ETAs With a Graph
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">
          How I rebuilt Delhivery&apos;s ETA system by treating the entire
          logistics network as one connected graph instead of a bunch of
          independent routes.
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
        src="/case-studies/delhivery/hero-network.png"
        alt="Delhivery network graph with the biggest breach-driving hubs sized by impact, Gurgaon dominant"
        caption="Delhivery's network — 1,590 facilities and 2,508 corridors in all — with the worst breach-driving hubs sized by impact. The thing that sent me down this rabbit hole."
      />

      {/* ===== WHY I PICKED THIS ===== */}
      <H2>Why this problem caught my eye</H2>
      <P>
        If you&apos;ve ever ordered something online in India, you&apos;ve
        probably seen a delivery ETA turn out to be wildly wrong. The package was
        supposed to arrive Tuesday — it shows up Thursday afternoon. That gap
        between what&apos;s promised and what actually happens is annoying for
        customers, but for the logistics company it&apos;s a much bigger problem:
        every late delivery is an SLA breach, every breach has a real cost, and
        most of them are systematically predictable if you look hard enough.
      </P>
      <P>
        Delhivery is India&apos;s largest fully-integrated logistics provider.
        Their current ETA system uses OSRM — an open-source road routing engine
        that finds the shortest path between two points and tells you how long it
        should take. The trouble is that OSRM doesn&apos;t know about traffic,
        monsoon, festival days, or the fact that the Bhiwandi hub takes a full
        hour longer to process trucks on Mondays.
      </P>
      <P>
        So I asked a simple question:{" "}
        <EM>
          what if we modeled the entire delivery network as a graph — facilities
          as nodes, corridors as edges — and let the model learn the structural
          quirks that OSRM ignores?
        </EM>
      </P>

      {/* ===== THE DATASET ===== */}
      <H2>What the data actually looked like</H2>
      <P>
        The dataset was 144,867 rows of trip telemetry — every time a truck
        passed a scan checkpoint, the system wrote a row. Once I started digging
        in, I realized the data was hierarchical, not flat:
      </P>
      <UL>
        <li>
          <S>Trips</S> — 14,817 unique customer shipments
        </li>
        <li>
          <S>OD-legs</S> — each trip is broken into hops (median ~2 hops)
        </li>
        <li>
          <S>Scans</S> — each leg has many scan events along the way
        </li>
      </UL>
      <P>
        That hierarchy mattered a lot. If I&apos;d treated every row as a
        separate trip, I would&apos;ve been double-counting like crazy. The first
        real chunk of work was just collapsing the scan-level rows into clean
        tables at the trip, leg, and corridor level.
      </P>
      <P>
        The most striking thing I found early on:{" "}
        <S>94.5% of trips ran more than 20% over OSRM&apos;s prediction</S>, with
        the median trip taking 86% longer than predicted. This wasn&apos;t noise
        — it was bias. OSRM was systematically wrong in the same direction almost
        every time.
      </P>

      {/* ===== PARETO INSIGHT ===== */}
      <H2>The Pareto moment</H2>
      <P>
        A few days into the analysis, I ran a quick aggregation that ended up
        shaping the entire project. I sorted all 2,508 corridors by total breach
        minutes and plotted cumulative contribution:
      </P>
      <CaseFigure
        src="/case-studies/delhivery/pareto-chart.png"
        alt="Pareto chart showing 50% of network breach comes from just 132 corridors"
        caption="50% of all SLA breach comes from 132 corridors. 80% from 588. That's 5.3% and 23.4% of the network, respectively."
      />
      <P>
        This was the moment the project clicked. Delhivery doesn&apos;t need to
        fix the whole network — they need to fix maybe 70&ndash;100 specific
        corridors. That&apos;s a tractable operational problem, not an impossible
        one. From here on, every recommendation I made was framed around this
        Pareto concentration.
      </P>

      {/* ===== ARCHITECTURE ===== */}
      <H2>How I structured the project</H2>
      <P>
        I broke the work into five phases. Each one fed into the next, and I
        tried to keep each phase&apos;s output as a clean intermediate artifact —
        tables, the graph object, model files — so I could iterate without
        rerunning everything from scratch.
      </P>
      <CaseFigure
        src="/case-studies/delhivery/architecture.png"
        alt="Project architecture diagram showing five phases from data pipeline to strategy memo"
        caption="The five-phase architecture. Each phase produces artifacts the next phase consumes — no monolithic notebook."
      />
      <OL>
        <li>
          <S>Data pipeline</S> — collapse 144K scan rows into OD-leg, trip, and
          corridor tables. Handle train/test split. Apply Bayesian shrinkage to
          corridors with few observations.
        </li>
        <li>
          <S>Bottleneck audit</S> — compute betweenness centrality, clustering
          coefficients, in/out degree, and a custom SLA breach contribution
          metric on the graph.
        </li>
        <li>
          <S>ETA prediction</S> — baseline XGBoost on trip features versus a
          graph-enhanced version using node2vec embeddings.
        </li>
        <li>
          <S>FTL vs Carting framework</S> — wrap the model in a decision-support
          tool that recommends route type per shipment.
        </li>
        <li>
          <S>Strategy memo</S> — 2-page deliverable for the Head of Network
          Operations with named hubs and quantified interventions.
        </li>
      </OL>

      {/* ===== BUILDING THE GRAPH ===== */}
      <H2>Building the graph (and a thing I got wrong)</H2>
      <P>
        The graph itself was straightforward to construct — facilities became
        nodes, corridors became edges, and edge weights captured the median
        delay factor (actual time divided by OSRM time). But I almost got the
        edge weights badly wrong.
      </P>
      <P>
        My first version computed each corridor&apos;s median delay factor
        directly from observed trips. The problem: some corridors had 2 trips,
        some had 5,000. A corridor with 2 trips and an observed factor of 4.5x
        would show up looking catastrophic — when really I just had two unlucky
        observations.
      </P>
      <P>
        The fix was <S>Bayesian shrinkage</S>: blend each corridor&apos;s
        observed median with a global prior, weighted by how much data I had. The
        math is simple:
      </P>
      <pre className="mb-5 overflow-x-auto rounded-[1rem] border border-white/10 bg-white/[0.04] p-4 font-mono text-sm leading-7 text-cyan-100/90">
        {`edge_weight = (n × observed_median + K × prior) / (n + K)`}
      </pre>
      <P>
        With <Code>K=10</Code> as a pseudo-count, a corridor with 2 trips and an
        observed factor of 4.5x got pulled down to ~2.4x — much closer to the
        network-wide median of 2.0. A corridor with 100 trips barely moved at
        all. The model automatically trusts data proportional to how much of it
        there is.
      </P>
      <P>
        This single change made all my downstream rankings honest. Without
        shrinkage, the top &ldquo;bottleneck corridors&rdquo; would have been
        polluted with small-sample noise.
      </P>

      {/* ===== BOTTLENECK AUDIT ===== */}
      <H2>Finding the actual bottlenecks</H2>
      <P>With a clean graph, I ran four kinds of network analysis to identify critical hubs:</P>
      <UL>
        <li>
          <S>Degree</S> — how many corridors connect to this hub?
        </li>
        <li>
          <S>Betweenness centrality</S> — how often does this hub lie on the
          shortest path between other facilities?
        </li>
        <li>
          <S>Clustering coefficient</S> — is this hub a bridge (no alternates) or
          part of a dense cluster?
        </li>
        <li>
          <S>SLA breach contribution</S> — how many breach-minutes flow through
          this hub?
        </li>
      </UL>
      <CaseFigure
        src="/case-studies/delhivery/top-hubs-network.png"
        alt="Network visualization of top 30 hubs by breach contribution"
        caption="The top 30 hubs by breach contribution. Gurgaon's dominance was immediately visible."
      />
      <P>
        One hub kept showing up at the top of every ranking:
        Gurgaon_Bilaspur_HB. It was #1 in breach contribution (12.1% of total
        network damage), #1 in betweenness centrality, and had clustering near
        zero — meaning if it slowed down, the network had no backup routes.
      </P>
      <P>The combined picture was a true dual-risk diagram:</P>
      <CaseFigure
        src="/case-studies/delhivery/betweenness-scatter.png"
        alt="Scatter plot of betweenness centrality versus breach contribution per facility"
        caption="Each dot is a facility. Top-right = high structural importance AND high damage. These are the primary intervention targets."
      />

      {/* ===== THE ML MODEL ===== */}
      <H2>Did the graph actually help?</H2>
      <P>
        The whole point of building the graph was to use it for prediction. The
        brief was clear about this — the &ldquo;graph advantage&rdquo; had to be
        measured, not claimed.
      </P>
      <P>I built two XGBoost models that were identical except for one thing:</P>
      <UL>
        <li>
          <S>Baseline</S>: trip-level features only — OSRM time, distance, number
          of legs, hour of day, day of week, route type.
        </li>
        <li>
          <S>Graph-enhanced</S>: same features, plus 64-dimensional node2vec
          embeddings for the source and destination facilities.
        </li>
      </UL>
      <P>
        node2vec works by doing random walks across the graph from each node,
        treating the walks like sentences and the nodes like words, then training
        a small neural network to predict which nodes appear near each other. The
        output is a 64-dim vector per facility that encodes its position in the
        network — facilities that get visited in similar patterns end up with
        similar embeddings.
      </P>

      <div className="my-10 grid gap-3 sm:grid-cols-3">
        {modelStats.map((model) => (
          <div
            key={model.name}
            className={`rounded-[1.25rem] border p-5 ${
              model.best
                ? "border-cyan-300/40 bg-cyan-300/[0.06] shadow-[0_18px_40px_rgba(34,211,238,0.08)]"
                : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <p
              className={`text-xs font-medium uppercase tracking-[0.16em] ${
                model.best ? "text-cyan-300" : "text-white/40"
              }`}
            >
              {model.name}
            </p>
            <p className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white">
              {model.mae}
            </p>
            <p className="mt-1 text-xs text-white/45">MAE</p>
            <p className="mt-4 text-lg font-semibold text-white/90">{model.acc}</p>
            <p className="mt-1 text-xs text-white/45">within 15% accuracy</p>
          </div>
        ))}
      </div>

      <CaseFigure
        src="/case-studies/delhivery/model-comparison.png"
        alt="Bar chart comparing OSRM, baseline, and graph model on MAE and within-15% accuracy"
        caption="The headline result. The graph-enhanced model wasn't just better than OSRM — it was meaningfully better than a strong baseline."
      />
      <P>
        For FTL trips specifically — the long-haul, high-value shipments — the
        within-15% accuracy jumped from <S>1.5% under OSRM to 62.5% under the
        graph model</S>. That&apos;s a 42x improvement on the metric customers
        actually feel.
      </P>
      <P>
        The graph contribution alone (graph model vs baseline) was a 26% MAE
        reduction. That confirmed the embeddings were doing real work — they
        weren&apos;t just along for the ride.
      </P>

      {/* ===== ONE THING I GOT WRONG ===== */}
      <H2>A thing I got wrong</H2>
      <P>
        Early in the project I spent half a day trying to figure out why a column
        called <Code>cutoff_timestamp</Code> was decreasing within trips. My
        first assumption was that it represented the SLA deadline, and the
        decrease meant... something I couldn&apos;t quite work out.
      </P>
      <P>
        Turns out it was just the scan event timestamp, and the file happened to
        sort each trip&apos;s scans in reverse-chronological order. Once I
        realized that, the dataset&apos;s hierarchy clicked and everything got
        easier. But I lost a real chunk of time chasing a phantom signal.
      </P>
      <P>
        The lesson I took from it: when something looks weird in a dataset, spend
        20 minutes just looking at a few raw rows in order before building any
        hypothesis about what&apos;s happening. I was building mental models on
        top of a sorting artifact.
      </P>

      {/* ===== THE DELIVERABLE ===== */}
      <H2>Turning the model into a decision</H2>
      <P>
        The final piece was the FTL vs Carting decision framework. The brief
        asked for an ML-backed framework that accounts for distance, time of day,
        AND the source facility&apos;s graph position. So I wrapped the prediction
        model in a scoring function that combines:
      </P>
      <UL>
        <li>
          Predicted travel time under each route type (using the graph model with
          counterfactual route_type)
        </li>
        <li>Estimated cost per route type (per-km rates plus fixed loading cost)</li>
        <li>SLA breach risk (probability of exceeding the customer&apos;s deadline)</li>
        <li>
          A graph-position modifier that increases SLA risk for shipments
          starting at structurally fragile hubs
        </li>
      </UL>
      <P>
        The framework outputs a recommendation per shipment with full
        justification — which option is cheaper, by how much, and why. On test
        data it disagreed with operator decisions on 15&ndash;25% of shipments,
        most of them concentrated in two regimes: short trips from bottleneck
        hubs (framework recommends FTL despite cost) and medium-distance Carting
        trips with high predicted delays.
      </P>
      <P>
        The whole thing got wrapped into a 2-page strategy memo written for the
        Head of Network Operations — no model jargon, no MAE in the body text,
        just named hubs and quantified actions. Plus a live Streamlit dashboard
        showing real-time delay risk scores per facility.
      </P>

      {/* ===== TAKEAWAYS ===== */}
      <H2>What I took away from this</H2>
      <P>A few things that surprised me looking back at the whole project:</P>
      <UL>
        <li>
          <S>The graph model&apos;s advantage was bigger than I expected.</S> I
          was hoping for a 10&ndash;15% MAE reduction over baseline; I got 26%.
          That tells me the network&apos;s structure really does carry signal
          that point-to-point features can&apos;t capture.
        </li>
        <li>
          <S>Most of the value came from analysis, not modeling.</S> The Pareto
          insight — that 80% of breach is in 23% of corridors — was way more
          strategically important than the model&apos;s accuracy gain. It changed
          the recommendations from &ldquo;fix everything&rdquo; to &ldquo;fix
          these 70 corridors first.&rdquo;
        </li>
        <li>
          <S>Statistical hygiene matters more than algorithmic novelty.</S>{" "}
          Bayesian shrinkage, train/test isolation, cold-start fallbacks — none
          of these are flashy, but they&apos;re the difference between a model
          that ships honest numbers and one that looks great in development and
          falls apart in production.
        </li>
        <li>
          <S>The deliverable is the project.</S> The brief was explicit that the
          strategy memo had to be written for an operations leader, not a data
          scientist. That constraint forced me to throw out half my analytical
          work and re-frame the rest around named hubs and rupee figures. Better
          project for it.
        </li>
      </UL>

      {/* ===== FOOTER ===== */}
      <footer className="mt-16 border-t border-white/10 pt-10">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/35">
          Tools used
        </p>
        <p className="mt-4 text-base leading-8 text-white/65">
          Python, pandas, NetworkX, node2vec (gensim-based), XGBoost,
          scikit-learn, matplotlib, Streamlit, Google Colab.
        </p>

        <p className="mt-8 text-sm font-medium uppercase tracking-[0.18em] text-white/35">
          Links
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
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

export default DelhiveryCaseStudy;
