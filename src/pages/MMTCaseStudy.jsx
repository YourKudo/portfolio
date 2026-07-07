import { H2, P, S, EM, UL, OL } from "../components/caseStudy";

// Medium-length (~3 min) product case study for the MakeMyTrip "Smart Group
// Trip Planner". The full slide deck is linked at the bottom (deck.pdf).
const META = ["~3 min read", "MakeMyTrip · Growth PM · GenAI"];

const stats = [
  { value: "68M+", label: "MakeMyTrip monthly active users" },
  { value: "52%", label: "struggle to create an itinerary" },
  { value: "60%", label: "can't get the group aligned" },
  { value: "7+", label: "apps juggled to plan one trip" },
];

const personas = [
  {
    name: "Aisha",
    role: "Primary · Group Trip Planner",
    tag: "Organized & passionate",
    quote: "I don't plan it to make it perfect, I plan it to make it smooth.",
  },
  {
    name: "Vicky",
    role: "Secondary · Trip Member",
    tag: "Easy-going & indecisive",
    quote: "I don't mind anything; I just love travelling with my friends.",
  },
];

const flow = [
  "Create a trip and invite the group",
  "Suggest and vote on the destination",
  "Explore and finalize stay and commute",
  "AI generates an editable itinerary from those choices",
  "Manually add or remove anything",
  "Book — the group is auto-notified and the itinerary auto-updates",
];

const metrics = [
  { type: "North Star", metric: "Bookings made via Trip Planner" },
  { type: "L1", metric: "New users acquired via Trip Planner" },
  { type: "L2", metric: "% of AI suggestions converted to bookings" },
  { type: "Guardrail", metric: "% of trips created with zero bookings" },
];

function MMTCaseStudy() {
  return (
    <article className="mt-10">
      {/* ===== HEADER ===== */}
      <header className="mb-12 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300/85">
          Growth PM · Product Case Study · GenAI
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl">
          Smart Group Trip Planner
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">
          A GenAI solution that helps group travelers collaboratively plan
          personalized itineraries on MakeMyTrip.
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

      {/* ===== OPPORTUNITY ===== */}
      <H2>The opportunity</H2>
      <P>
        MakeMyTrip is India&apos;s #1 online travel platform — flights, hotels,
        trains, buses — with 68M+ monthly active users. Its revenue comes from
        booking commissions and ads, so <S>better planning directly drives more
        bookings.</S> The brief: use GenAI to strengthen the <EM>Plan</EM> stage
        of the traveler journey (Dream → Plan → Book → Experience → Share).
      </P>

      {/* ===== PROBLEM ===== */}
      <H2>The problem</H2>
      <P>
        <S>Group travelers struggle to collaboratively create personalized
        itineraries.</S> A 5-Whys traced it to the root: they can&apos;t decide
        efficiently as a group → there are too many moving factors (stay,
        commute, budget, dates) → and no single tool consolidates it all so they
        can plan together.
      </P>
      <P>
        Research backed it up — a 53-person survey, 7 interviews, and secondary
        research: 52% struggle to build an itinerary, 60% can&apos;t get everyone
        on the same page, and people juggle 7+ apps to plan one trip. Tellingly,
        57% of Indians prefer a planned itinerary, and people genuinely{" "}
        <EM>enjoy</EM> planning — the &ldquo;IKEA effect.&rdquo;
      </P>

      {/* ===== WHO ===== */}
      <H2>Who I built for</H2>
      <P>
        I focused on <S>leisure group travelers</S> over business or solo — the
        biggest pain, the highest spend, and the strongest &ldquo;group
        pull&rdquo; growth potential. Two personas anchored every decision:
      </P>
      <div className="my-7 grid gap-4 sm:grid-cols-2">
        {personas.map((persona) => (
          <div key={persona.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-lg font-semibold text-white">{persona.name}</p>
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-cyan-300/80">
                {persona.role}
              </p>
            </div>
            <p className="mt-1 text-sm text-white/50">{persona.tag}</p>
            <p className="mt-4 text-[0.95rem] italic leading-7 text-white/70">
              &ldquo;{persona.quote}&rdquo;
            </p>
          </div>
        ))}
      </div>

      {/* ===== SOLUTION ===== */}
      <H2>The solution</H2>
      <P>
        I evaluated two GenAI directions with an <S>(I×C)/(U×V×B)</S>{" "}
        prioritization — impact and confidence weighed against usability, value,
        and business risk:
      </P>
      <UL>
        <li>
          <S>AI Quiz → auto-itinerary</S> — a quiz generates the plan for you.{" "}
          <EM>Score: 1.</EM>
        </li>
        <li>
          <S>Smart Group Trip Planner</S> — the group explores, saves, and votes
          on stays and commute; AI builds the itinerary from those real choices;
          manual edits are always supported. <EM>Score: 3 — chosen.</EM>
        </li>
      </UL>
      <P>
        It wins because it creates higher pull through group collaboration,{" "}
        <S>replicates the real planning journey</S>, and has AI <EM>assist</EM>{" "}
        rather than replace the user&apos;s choices.
      </P>

      {/* ===== HOW IT WORKS ===== */}
      <H2>How it works</H2>
      <OL>
        {flow.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </OL>
      <P>
        Under the hood: App → Load Balancer → App Server → AI engine (pulls saved
        preferences from the Trip DB) → generates and stores the itinerary →
        displays it back to the whole group.
      </P>

      {/* ===== METRICS ===== */}
      <H2>Measuring success</H2>
      <div className="my-7 overflow-hidden rounded-2xl border border-white/10">
        {metrics.map((row, index) => (
          <div
            key={row.type}
            className={`grid grid-cols-[120px_1fr] gap-4 px-5 py-4 sm:grid-cols-[160px_1fr] ${
              index > 0 ? "border-t border-white/10" : ""
            }`}
          >
            <span className="text-sm font-semibold text-white">{row.type}</span>
            <span className="text-sm leading-6 text-white/65">{row.metric}</span>
          </div>
        ))}
      </div>
      <P>
        Two risks I designed around: generic AI suggestions (a &ldquo;mark as
        helpful&rdquo; feedback loop keeps refining personalization) and bookings
        made on other platforms (manual-add and email-forward import keep the
        itinerary complete).
      </P>

      {/* ===== DECK CTA ===== */}
      <section className="mt-16 border-t border-white/10 pt-10">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/35">
          The full deck
        </p>
        <p className="mt-3 max-w-2xl text-base leading-8 text-white/65">
          The complete case study — market sizing, research, journey maps,
          wireframes, architecture, and the full metrics tree — lives in the deck
          below.
        </p>

        <a
          href="/case-studies/mmt/deck.pdf"
          target="_blank"
          rel="noreferrer"
          className="group mt-6 block overflow-hidden rounded-[1.25rem] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.38)]"
        >
          <img
            src="/case-studies/mmt/cover.png"
            alt="MakeMyTrip Smart Group Trip Planner — case study deck cover"
            loading="lazy"
            className="block w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </a>

        <a
          href="/case-studies/mmt/deck.pdf"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_18px_34px_rgba(255,255,255,0.16)]"
        >
          View full case study deck
          <span aria-hidden="true">→</span>
        </a>
      </section>
    </article>
  );
}

export default MMTCaseStudy;
