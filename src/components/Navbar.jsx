import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 3.75V12.25M10 12.25L13.5 8.75M10 12.25L6.5 8.75M4 14.75H16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3C4.17 3 3.5 3.72 3.5 4.66c0 .92.65 1.66 1.71 1.66h.02c1.1 0 1.77-.74 1.77-1.66C6.98 3.72 6.35 3 5.25 3ZM20.5 12.93c0-3.47-1.85-5.08-4.32-5.08-1.99 0-2.88 1.09-3.37 1.86V8.5H9.44c.04.8 0 11.5 0 11.5h3.37v-6.42c0-.34.03-.68.13-.92.27-.68.89-1.39 1.92-1.39 1.35 0 1.89 1.03 1.89 2.54V20h3.38v-7.07Z" />
    </svg>
  );
}

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);

      // Hide while scrolling down (once past the top); reveal on scroll up.
      if (y < 80) {
        setIsHidden(false);
      } else if (y > lastScrollY.current + 4) {
        setIsHidden(true);
      } else if (y < lastScrollY.current - 4) {
        setIsHidden(false);
      }
      lastScrollY.current = y;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined;
    }

    const closeMenuOnResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", closeMenuOnResize);

    return () => {
      window.removeEventListener("resize", closeMenuOnResize);
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 will-change-transform ${
        isHidden && !isMobileMenuOpen ? "-translate-y-full" : "translate-y-0"
      } ${
        isScrolled
          ? "bg-black/80 shadow-[0_10px_30px_rgba(0,0,0,0.24)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          <Link
            to="/"
            className="text-base font-medium tracking-[-0.02em] text-white transition-opacity hover:opacity-70"
            onClick={handleLinkClick}
          >
            Vidhan Agarwal
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <nav className="flex items-center gap-8 text-sm font-medium text-white/80">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="relative transition-opacity duration-200 hover:opacity-70"
                >
                  <span>{item.label}</span>
                  <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-white transition-transform duration-300 hover:scale-x-100" />
                </Link>
              ))}
            </nav>

            <a
              href="https://www.linkedin.com/in/vidhan-agarwal-41ab31280/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white transition duration-200 hover:scale-[1.02] hover:bg-white/10"
            >
              <LinkedInIcon />
            </a>

            <a
              href="https://drive.google.com/file/d/157azjQywluvOVTI9q9KF_-8Hs5AcUBAG/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition duration-200 hover:scale-[1.02] hover:opacity-90"
            >
              <DownloadIcon />
              <span className="ml-2">Resume</span>
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/10 md:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            <span className="relative h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            isMobileMenuOpen ? "max-h-80 pt-4 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="rounded-3xl bg-black/95 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.24)] backdrop-blur-xl">
            <nav className="flex flex-col gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={handleLinkClick}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://www.linkedin.com/in/vidhan-agarwal-41ab31280/"
                target="_blank"
                rel="noreferrer"
                onClick={handleLinkClick}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10"
              >
                LinkedIn
              </a>
              <a
                href="https://drive.google.com/"
                target="_blank"
                rel="noreferrer"
                onClick={handleLinkClick}
                className="mt-3 inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition duration-200 hover:opacity-90"
              >
                <DownloadIcon />
                <span className="ml-2">Resume</span>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
