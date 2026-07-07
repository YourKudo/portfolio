export const categories = ["Product", "Data", "AI"];

// Single source of truth for every project. Both the home "Selected Work"
// section and the individual /work/:slug detail pages read from this array.
// Edit the case-study copy (problem / approach / outcome / details) freely —
// these fields drive the medium-detail project pages.
export const projects = [
  {
    slug: "mmt-trip-planner",
    type: "Product",
    categoryLine: "Growth PM • Product Case Study • GenAI",
    title: "Smart Group Trip Planner",
    summary:
      "A GenAI feature for MakeMyTrip that lets group travelers explore, vote, and co-build personalized itineraries — turning planning into bookings.",
    overview:
      "A Growth PM case study using GenAI to fix the Plan stage of MakeMyTrip's journey. Group travelers explore and vote on stays and commute, AI builds an editable itinerary from those real choices, and bookings flow back in — grounded in user research, a prioritization framework, and a clear metrics tree.",
    labels: ["Product Strategy", "GenAI", "Growth", "0 → 1"],
    theme: "product",
    cardImage: "/case-studies/mmt/cover.png",
    background: "from-[#070711] via-[#12186b] to-[#04040a]",
    github: "#",
    caseStudy: "#",
    // Renders the full custom case study at src/pages/MMTCaseStudy.jsx; the
    // slide deck is linked from the bottom of that page (public/.../mmt/deck.pdf).
    customCaseStudy: true,
    details: {
      role: "Growth Product Manager",
      timeline: "Product Case Study",
      tools: ["Product Strategy", "GenAI", "User Research"],
    },
    problem:
      "Group travelers can't collaboratively create personalized itineraries — they struggle to align, there are too many factors (stay, commute, budget, dates), and no single tool consolidates planning.",
    approach:
      "Scoped to leisure group travelers, validated with a 53-person survey plus interviews, then chose a Smart Group Trip Planner (explore → vote → AI-built editable itinerary) over an AI-quiz approach via an (I×C)/(U×V×B) prioritization.",
    outcome:
      "A vertical GenAI feature spanning trip creation, group voting, AI itinerary generation, and booking — with a North Star of bookings via Trip Planner and a guardrail against zero-booking trips.",
  },
  {
    slug: "matiks-usa-expansion",
    type: "Product",
    categoryLine: "Case Competition • Go-to-Market • Growth",
    title: "Matiks — USA Market Expansion",
    summary:
      "A capital-efficient go-to-market strategy to enter the US Mind Sports market — 100K users at the lowest possible CPA via a three-channel retention system.",
    overview:
      "A Tech GC'26 case-competition strategy for taking Matiks (real-time 1v1 Mind Sports) into the US from zero recognition. Motivation-first segmentation drives a three-channel GTM — schools, cafés, and corporate — projected to clear the 100K-user target at a ~$1.2 blended CPA, under a $150K budget.",
    labels: ["Go-to-Market", "Market Entry", "Growth Strategy", "Product Strategy"],
    theme: "product",
    cardImage: "/case-studies/matiks/cover.png",
    background: "from-[#070711] via-[#12186b] to-[#04040a]",
    github: "#",
    caseStudy: "#",
    // Renders the full custom case study at src/pages/MatiksCaseStudy.jsx; the
    // slide deck is linked from the bottom of that page (public/.../matiks/deck.pdf).
    customCaseStudy: true,
    details: {
      role: "Growth Strategy (Team Case Competition)",
      timeline: "Tech GC'26",
      tools: ["Market Entry", "GTM", "Growth Modeling"],
    },
    problem:
      "Take Matiks — a brand with zero US recognition — to its first 100K active users at the lowest possible CPA, under a $150K / 6-month budget, with no product changes and no existing US partnerships.",
    approach:
      "Anchored on 'motivation beats demographics': each age cohort gets its own value prop, channel, and revenue model across a three-channel GTM (schools, cafés, corporate), with retention built through competition and a four-metric North Star system.",
    outcome:
      "A plan projected to reach ~106K users and ~31.7K MAU on ~$129K spend — beating every target at a blended CPA of ~$1.2 — backed by a 13-risk mitigation matrix and a phased Tier 1/2 rollout.",
  },
  {
    slug: "delhivery-graph-eta",
    type: "Data",
    categoryLine: "Data Science • Graph ML • Logistics",
    title: "Graph-Based ETA Intelligence",
    summary:
      "Rebuilt Delhivery's delivery ETAs by modeling the entire logistics network as one connected graph.",
    overview:
      "A graph-machine-learning system that treats Delhivery's logistics network as a single connected graph — facilities as nodes, corridors as edges — to learn the structural delays that point-to-point routing engines miss. Cut ETA error 71% versus OSRM.",
    labels: ["Graph ML", "node2vec", "XGBoost", "Streamlit"],
    theme: "data",
    // Pre-designed banner shown as the home work-card thumbnail. When present,
    // WorkCard renders this image instead of the CSS MockupScene + title header.
    cardImage: "/case-studies/delhivery/thumbnail.png",
    background: "from-[#07231d] via-[#0c5b4a] to-[#041712]",
    github: "https://github.com/yourname/delhivery-graph-eta",
    caseStudy: "#",
    // Renders the full custom case study at src/pages/DelhiveryCaseStudy.jsx
    // instead of the templated problem/approach/outcome layout.
    customCaseStudy: true,
    details: {
      role: "Data Scientist",
      timeline: "Case Study",
      tools: ["Python", "NetworkX", "node2vec", "XGBoost", "Streamlit"],
    },
    problem:
      "Delhivery's OSRM-based ETAs were systematically wrong — 94.5% of trips ran more than 20% over prediction — because shortest-path routing ignores traffic, hub processing delays, and network structure.",
    approach:
      "Modeled the network as a graph, applied Bayesian shrinkage to corridor delay factors, audited bottleneck hubs with centrality metrics, and compared a baseline XGBoost model against a graph-enhanced version using node2vec embeddings.",
    outcome:
      "The graph-enhanced model cut MAE from 190.9 to 55.0 minutes and lifted within-15% accuracy from 2.7% to 45.7% — a 26% gain over a strong baseline, with FTL accuracy improving 42x.",
  },
  {
    slug: "ev-tariff",
    type: "Data",
    categoryLine: "Machine Learning • Time Series • Dynamic Pricing",
    title: "Dynamic EV Charging Tariffs",
    summary:
      "A three-agent system that forecasts demand, sets dynamic prices, and learns from outcomes — across two very different charging networks.",
    overview:
      "Replaced flat EV charging rates with three coordinated agents — a LightGBM demand forecaster (R² = 0.957), a transparent rule-based pricing engine, and a monitoring loop — validated across a workplace network (Caltech) and a public one (Shenzhen).",
    labels: ["LightGBM", "Time Series", "Dynamic Pricing", "Python"],
    theme: "data",
    cardImage: "/case-studies/ev-tariff/thumbnail.png",
    background: "from-[#07231d] via-[#0c5b4a] to-[#041712]",
    github: "https://github.com/yourname/ev-tariff-agents",
    caseStudy: "#",
    // Renders the full custom case study at src/pages/EVTariffCaseStudy.jsx
    // instead of the templated problem/approach/outcome layout.
    customCaseStudy: true,
    details: {
      role: "ML / Data Scientist",
      timeline: "Case Study",
      tools: ["Python", "LightGBM", "scikit-learn"],
    },
    problem:
      "Most EV charging networks use a single flat rate all day, wasting capacity — idle chargers and overflowing ones are priced identically, with no way to shift demand.",
    approach:
      "Split the problem into three agents: a LightGBM model forecasting station utilization an hour ahead, a transparent rule engine turning forecasts into surge/discount/baseline prices, and a monitoring agent that tracks KPIs and closes the feedback loop. Validated on two structurally different networks.",
    outcome:
      "Dynamic pricing lifted utilization ~4% and off-peak sessions ~11% at a modest 3.6% revenue trade-off, using an elasticity sensitivity sweep instead of a single guessed assumption — and caught a data leak that had inflated the forecast to a fake R² = 0.998.",
  },
  {
    slug: "captcha-crnn",
    type: "AI",
    categoryLine: "Deep Learning • Computer Vision • OCR",
    title: "Reading Distorted Text with a CRNN",
    summary:
      "Trained a CRNN with CTC loss to read 6-character CAPTCHAs through blur, noise, and occlusion.",
    overview:
      "A CRNN (CNN + bidirectional LSTM, trained with CTC loss) that reads 6-character alphanumeric CAPTCHAs distorted by blur, speckle noise, occlusion, and irregular spacing — learning character alignment on its own, with no per-position labels.",
    labels: ["CRNN", "CTC Loss", "ResNet-18", "PyTorch"],
    theme: "ai",
    cardImage: "/case-studies/captcha-crnn/thumbnail.png",
    background: "from-[#041b1e] via-[#0d4f5c] to-[#0a7b8c]",
    github: "https://github.com/yourname/captcha-crnn",
    caseStudy: "#",
    // Renders the full custom case study at src/pages/CaptchaCRNNCaseStudy.jsx
    // instead of the templated problem/approach/outcome layout.
    customCaseStudy: true,
    details: {
      role: "ML Engineer",
      timeline: "Case Study",
      tools: ["PyTorch", "ResNet-18", "Colab (T4)"],
    },
    problem:
      "Reading 6-character CAPTCHAs where every image has six spatially-varying labels distorted by blur, speckle noise, occlusion, and irregular character spacing — so fixed-position classification heads break down.",
    approach:
      "Built a CRNN: a modified pretrained ResNet-18 turns the image into 32 feature stripes, a bidirectional LSTM reads them as a sequence, and CTC loss learns the alignment between stripes and characters without hand-labeled positions.",
    outcome:
      "Reached a validation Character Error Rate in the low single digits, with remaining errors concentrated on visually ambiguous pairs (0/O, 1/I, 5/S) — roughly where a human would hesitate too.",
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);
