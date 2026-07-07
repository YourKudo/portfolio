import { useState } from "react";

// Shared presentational primitives for the long-form custom case study pages
// (e.g. DelhiveryCaseStudy, CaptchaCRNNCaseStudy). Keeps typography, figures,
// and spacing consistent across every case study.

// Renders an image, falling back to a styled placeholder frame if the file is
// missing or fails to load — so case studies look intentional before the real
// assets are dropped into /public.
export function CaseFigure({ src, alt, caption, priority = false }) {
  const [errored, setErrored] = useState(false);

  return (
    <figure className={priority ? "mb-14" : "my-12"}>
      {errored ? (
        <div className="flex aspect-[16/9] w-full items-center justify-center rounded-[1.25rem] border border-dashed border-white/15 bg-white/[0.03] px-6 text-center">
          <span className="text-sm text-white/40">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          onError={() => setErrored(true)}
          className="w-full rounded-[1.25rem] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.38)]"
        />
      )}
      {caption ? (
        <figcaption className="mt-3 text-sm italic leading-7 text-white/45">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function H2({ children }) {
  return (
    <h2 className="mb-5 mt-16 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-[1.75rem]">
      {children}
    </h2>
  );
}

export function P({ children }) {
  return <p className="mb-5 text-[1.05rem] leading-8 text-white/70">{children}</p>;
}

export function S({ children }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

export function EM({ children }) {
  return <em className="italic text-white/85">{children}</em>;
}

export function Code({ children }) {
  return (
    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-cyan-200">
      {children}
    </code>
  );
}

export function UL({ children }) {
  return (
    <ul className="mb-5 list-disc space-y-2 pl-6 text-[1.05rem] leading-8 text-white/70 marker:text-white/35">
      {children}
    </ul>
  );
}

export function OL({ children }) {
  return (
    <ol className="mb-5 list-decimal space-y-3 pl-6 text-[1.05rem] leading-8 text-white/70 marker:text-white/40">
      {children}
    </ol>
  );
}
