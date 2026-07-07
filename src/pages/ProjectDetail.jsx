import { Link, useParams } from "react-router-dom";
import MockupScene from "../components/MockupScene";
import DelhiveryCaseStudy from "./DelhiveryCaseStudy";
import CaptchaCRNNCaseStudy from "./CaptchaCRNNCaseStudy";
import EVTariffCaseStudy from "./EVTariffCaseStudy";
import MMTCaseStudy from "./MMTCaseStudy";
import MatiksCaseStudy from "./MatiksCaseStudy";
import { getProjectBySlug, projects } from "../data/projects";

// Slug -> full custom case study component. Projects listed here render their
// own page body instead of the templated problem/approach/outcome layout.
const caseStudyComponents = {
  "delhivery-graph-eta": DelhiveryCaseStudy,
  "captcha-crnn": CaptchaCRNNCaseStudy,
  "ev-tariff": EVTariffCaseStudy,
  "mmt-trip-planner": MMTCaseStudy,
  "matiks-usa-expansion": MatiksCaseStudy,
};

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.2-3.37-1.2-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.58 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.36 1.9-1.33 2.74-1.05 2.74-1.05.56 1.41.21 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.81-4.57 5.07.36.32.68.93.68 1.88 0 1.36-.01 2.45-.01 2.79 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
    </svg>
  );
}

function StorySection({ eyebrow, body }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-7 shadow-[0_16px_40px_rgba(0,0,0,0.2)] backdrop-blur-sm sm:p-9">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/35">
        {eyebrow}
      </p>
      <p className="mt-4 text-base leading-8 text-white/72 sm:text-lg">{body}</p>
    </div>
  );
}

function ProjectNotFound() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-[700px] text-center">
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-white/35">
          404 • Project
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
          This project doesn&apos;t exist
        </h1>
        <p className="mt-5 text-base leading-8 text-white/65">
          The case study you&apos;re looking for may have been moved or renamed.
        </p>
        <Link
          to="/#work"
          className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:scale-[1.02]"
        >
          ← Back to all work
        </Link>
      </div>
    </section>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <ProjectNotFound />;
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const CaseStudyComponent = caseStudyComponents[project.slug];

  return (
    <main className="relative overflow-hidden bg-[#07090d]">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="h-full w-full bg-[linear-gradient(to_right,rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[size:44px_44px]" />
      </div>

      <div
        className={`relative mx-auto px-6 pb-16 pt-28 sm:pb-20 sm:pt-32 ${
          CaseStudyComponent ? "max-w-[780px]" : "max-w-[1100px]"
        }`}
      >
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-white/55 transition-colors duration-200 hover:text-white"
        >
          ← Back to all work
        </Link>

        {CaseStudyComponent ? (
          <CaseStudyComponent />
        ) : (
          <>
        <header className="mt-10 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/45">
            {project.categoryLine}
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl lg:text-[3.75rem]">
            {project.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {project.labels.map((label) => (
              <span
                key={label}
                className="rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs font-medium text-white/82 backdrop-blur-sm"
              >
                {label}
              </span>
            ))}
          </div>
        </header>

        <div className={`relative mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br ${project.background} shadow-[0_28px_70px_rgba(0,0,0,0.32)]`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_30%)] opacity-70" />
          <div className="relative p-6 lg:p-10">
            <div className="relative mx-auto min-h-[20rem] max-w-5xl lg:min-h-[24rem]">
              <div className="absolute inset-0">
                <MockupScene theme={project.theme} />
              </div>
            </div>
          </div>
        </div>

        {project.details && (
          <div className="mt-10 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 sm:grid-cols-3">
            <div className="bg-[#0c1117] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/35">
                Role
              </p>
              <p className="mt-2 text-base font-medium text-white/85">
                {project.details.role}
              </p>
            </div>
            <div className="bg-[#0c1117] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/35">
                Timeline
              </p>
              <p className="mt-2 text-base font-medium text-white/85">
                {project.details.timeline}
              </p>
            </div>
            <div className="bg-[#0c1117] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/35">
                Tools
              </p>
              <p className="mt-2 text-base font-medium text-white/85">
                {project.details.tools.join(", ")}
              </p>
            </div>
          </div>
        )}

        <section className="mt-12">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/35">
            Overview
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-9 text-white/72">
            {project.overview}
          </p>
        </section>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <StorySection eyebrow="The Problem" body={project.problem} />
          <StorySection eyebrow="The Approach" body={project.approach} />
        </div>

        <div className="mt-6">
          <StorySection eyebrow="The Outcome" body={project.outcome} />
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={project.github}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/6 px-6 py-3 text-sm font-medium text-white/85 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:text-white"
          >
            <GithubIcon />
            View on GitHub
          </a>
          <Link
            to="/#contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:scale-[1.02]"
          >
            Let&apos;s talk →
          </Link>
        </div>
          </>
        )}

        <div className="mt-20 border-t border-white/10 pt-10">
          <Link
            to={`/work/${nextProject.slug}`}
            className="group flex flex-col items-start justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-7 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.08] sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/35">
                Next project
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white">
                {nextProject.title}
              </p>
            </div>
            <span className="text-base font-medium text-white/55 transition-colors duration-200 group-hover:text-white">
              Read case study →
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ProjectDetail;
