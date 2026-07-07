import { Link } from "react-router-dom";
import MockupScene from "./MockupScene";
import SmartPhoto from "./SmartPhoto";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.2-3.37-1.2-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.58 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.36 1.9-1.33 2.74-1.05 2.74-1.05.56 1.41.21 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.81-4.57 5.07.36.32.68.93.68 1.88 0 1.36-.01 2.45-.01 2.79 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
    </svg>
  );
}

// The CSS mockup visual on a gradient backdrop. Used directly for projects
// without a custom banner, and as the fallback if a cardImage fails to load.
function MockupHero({ project }) {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_30%)] opacity-70" />
      <div className="relative p-6 lg:p-8">
        <div className="relative mx-auto min-h-[18rem] max-w-5xl lg:min-h-[22rem]">
          <div className="absolute inset-0 transition-transform duration-300 ease-in-out group-hover:scale-[1.03]">
            <MockupScene theme={project.theme} />
          </div>
        </div>
      </div>
    </>
  );
}

function WorkCard({ project }) {
  const hasBanner = Boolean(project.cardImage);

  return (
    <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c1117] shadow-[0_28px_70px_rgba(0,0,0,0.28)]">
      {/* A custom banner already contains the title; skip the text header to
          avoid duplicating it. */}
      {!hasBanner && (
        <div className="px-8 pb-0 pt-8 text-center lg:px-10 lg:pt-10">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/45">
            {project.categoryLine}
          </p>
          <h3 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-[1] tracking-[-0.05em] text-white sm:text-4xl lg:text-[3.25rem]">
            {project.title}
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
            {project.summary}
          </p>
        </div>
      )}

      {hasBanner ? (
        <Link
          to={`/work/${project.slug}`}
          aria-label={`View case study: ${project.title}`}
          className="group relative block overflow-hidden"
        >
          <SmartPhoto
            src={project.cardImage}
            alt={`${project.title} — case study preview`}
            className="block w-full transition-transform duration-300 ease-in-out group-hover:scale-[1.03]"
            fallback={
              <div className={`relative bg-gradient-to-br ${project.background}`}>
                <MockupHero project={project} />
              </div>
            }
          />
        </Link>
      ) : (
        <Link
          to={`/work/${project.slug}`}
          aria-label={`View case study: ${project.title}`}
          className={`group relative mt-8 block overflow-hidden bg-gradient-to-br ${project.background}`}
        >
          <MockupHero project={project} />
        </Link>
      )}

      <div className="p-8 lg:p-10">
        <div className="mb-5 flex flex-wrap gap-2">
          {project.labels.map((label) => (
            <span
              key={label}
              className="rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs font-medium text-white/82 backdrop-blur-sm"
            >
              {label}
            </span>
          ))}
        </div>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/35">
          Overview
        </p>
        <p className="mt-4 text-base leading-8 text-white/68">
          {project.overview}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {project.github && project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/6 px-5 py-3 text-sm font-medium text-white/85 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:text-white hover:shadow-[0_18px_34px_rgba(0,0,0,0.22)]"
            >
              <GithubIcon />
              GitHub
            </a>
          )}
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_18px_34px_rgba(255,255,255,0.16)]"
          >
            Read Case Study →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default WorkCard;
