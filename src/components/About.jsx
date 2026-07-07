import SmartPhoto from "./SmartPhoto";
import JourneyTimeline from "./JourneyTimeline";
import heroPlaceholder from "../assets/hero-placeholder.jpeg";
import figmaLogo from "../assets/stack/figma-logo.png";
import ClaudeLogo from "../assets/stack/claude-color.png";
import pythonLogo from "../assets/stack/python-logo.png";
import sqlLogo from "../assets/stack/sql-logo.jpg";
import openAILogo from "../assets/stack/openai-logo.png";
import excellogo from "../assets/stack/excel-logo.png";
import notionlogo from "../assets/stack/Notion-logo.png";
const toolkit = [
  { name: "Figma", accent: "from-pink-500 to-orange-400", symbol: "F", logo: figmaLogo },
  { name: "Claude", accent: "from-neutral-700 to-neutral-900", symbol: "N", logo: ClaudeLogo },
  { name: "Python", accent: "from-blue-500 to-yellow-400", symbol: "Py", logo: pythonLogo },
  { name: "SQL", accent: "from-emerald-500 to-teal-400", symbol: "SQL", logo: sqlLogo },
  { name: "OpenAI", accent: "from-violet-500 to-indigo-400", symbol: "AI", logo: openAILogo },
  { name: "Excel", accent: "from-cyan-500 to-sky-400", symbol: "T", logo: excellogo },
  { name: "Notion", accent: "from-sky-400 to-cyan-300", symbol: "R", logo: notionlogo },
];

const skillsLeft = [
  "Product Management",
  "User Research",
  "UI/UX",
  "Wireframing",
  "AI Product Development",
];

const skillsRight = [
  "Product Analytics",
  "Roadmapping",
  "API Testing",
  "Agile Methodologies",
  "Frontend Development",
];

function StackIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="mx-auto h-8 w-8 text-white/40"
      aria-hidden="true"
    >
      <path
        d="M12 3L17 6V11L12 14L7 11V6L12 3Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M7 6L12 9L17 6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M12 9V14" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8.5 13.2L12 15.3L15.5 13.2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 17L12 18.2L14 17" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function Toolkit() {
  return (
    <div className="mt-20">
      <div className="text-center">
        <StackIcon />
        <p className="mt-5 text-sm font-medium uppercase tracking-[0.24em] text-white/35">
          MY STACK
        </p>
        <h3 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
          tools &amp; softwares
        </h3>
      </div>

      <div className="mx-auto mt-10 max-w-6xl rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-8 shadow-[0_22px_50px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:px-8 sm:py-10">
        <p className="text-center text-xs font-medium uppercase tracking-[0.22em] text-white/30">
          MY CURRENT TECH STACK
        </p>

        <div className="mt-8 overflow-x-auto pb-2">
          <div className="mx-auto flex min-w-max items-center justify-center gap-4 sm:gap-6">
            {toolkit.map((tool) => (
              <div
                key={tool.name}
                className="group flex w-24 shrink-0 flex-col items-center rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.08] hover:shadow-[0_16px_30px_rgba(0,0,0,0.24)] sm:w-28 sm:p-5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-[1rem] bg-[#05070b] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                  {tool.logo ? (
                    <img
                      src={tool.logo}
                      alt={`${tool.name} logo`}
                      className="h-10 w-10 rounded-[0.85rem] object-cover"
                    />
                  ) : (
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-[0.85rem] bg-gradient-to-br ${tool.accent} text-xs font-semibold text-white`}
                    >
                      {tool.symbol}
                    </div>
                  )}
                </div>
                <p className="mt-3 text-sm font-medium text-gray-300">{tool.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EducationCard() {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/6 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)] backdrop-blur-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/35">
            Education
          </p>
          <h4 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white">
            Indian Institute of Technology, Roorkee
          </h4>
          <p className="mt-3 text-base leading-7 text-white/65">
            B.Tech in Geological Technology, with a focus on data-driven applications and AI in geosciences. I&apos;m passionate about leveraging technology to solve complex problems and create impactful solutions.
          </p>
        </div>
        <span className="rounded-full bg-blue-500/12 px-4 py-2 text-sm font-semibold text-blue-300">
          2023-2028
        </span>
      </div>
    </div>
  );
}

function SkillsCard() {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/6 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)] backdrop-blur-sm">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/35">Skills</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6">
        <div className="space-y-4">
          {skillsLeft.map((skill) => (
            <div key={skill} className="flex items-center gap-3 text-white/78">
              <span className="h-2 w-2 rounded-full bg-white" />
              <span className="text-base leading-7">{skill}</span>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {skillsRight.map((skill) => (
            <div key={skill} className="flex items-center gap-3 text-white/78">
              <span className="h-2 w-2 rounded-full bg-white" />
              <span className="text-base leading-7">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DiamondIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true">
      <rect
        x="6"
        y="6"
        width="12"
        height="12"
        rx="2"
        transform="rotate(45 12 12)"
        fill="currentColor"
      />
    </svg>
  );
}

function AboutIntro() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
      <div className="mx-auto w-full max-w-[300px] -rotate-[2deg] rounded-[1.25rem] border border-white/10 bg-white/90 p-3 shadow-[0_30px_70px_rgba(0,0,0,0.4)]">
        <div className="aspect-[4/5] overflow-hidden rounded-[0.85rem]">
          <SmartPhoto
            src="/images/about-portrait.jpg"
            alt="Vidhan Agarwal"
            className="h-full w-full object-cover"
            fallback={
              <img
                src={heroPlaceholder}
                alt="Vidhan Agarwal"
                className="h-full w-full object-cover"
              />
            }
          />
        </div>
      </div>

      <div>
        <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.22em] text-cyan-300/85">
          <DiamondIcon />
          About Me
        </p>
        <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
          a little about myself
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-white/70">
          <p>
            I&apos;m Vidhan Agarwal, currently studying at IIT Roorkee. I&apos;m deeply
            interested in building products that combine technology, data, and real-world
            impact. Over time, I&apos;ve explored product management, AI systems, and
            analytics-driven decision making.
          </p>
          <p>
            Outside of work, I enjoy exploring new ideas, working on side projects, and
            understanding how systems work at scale. I&apos;m always curious to learn and
            build things that create meaningful value.
          </p>
        </div>
        <p
          className="mt-8 text-5xl leading-none text-cyan-300"
          style={{ fontFamily: "'Caveat', cursive" }}
        >
          Vidhan.
        </p>
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="bg-transparent py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-6">
        <AboutIntro />
      </div>

      <JourneyTimeline />

      <div className="mx-auto max-w-[1200px] px-6">
        <Toolkit />

        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <EducationCard />
          <SkillsCard />
        </div>
      </div>
    </section>
  );
}

export default About;
