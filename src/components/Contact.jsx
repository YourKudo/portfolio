import { useRef, useState } from "react";

const email = "vidhanagarwal675@gmail.com";

function CopyIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="7.25"
        y="4.25"
        width="8.5"
        height="10.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5.75 11.75H5C3.89543 11.75 3 10.8546 3 9.75V5C3 3.89543 3.89543 3 5 3H9.75C10.8546 3 11.75 3.89543 11.75 5V5.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowBadge({ label, side, active }) {
  const isLeft = side === "left";

  return (
    <div
      className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 items-center gap-3 lg:flex ${
        isLeft ? "left-10" : "right-10 flex-row-reverse"
      }`}
    >
      <div
        className={`rounded-full px-4 py-2 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(15,23,42,0.12)] transition-all duration-300 ease-in-out ${
          isLeft ? "bg-violet-500" : "bg-rose-500"
        } ${
          active
            ? "translate-x-0 translate-y-0 opacity-100"
            : `${isLeft ? "-translate-x-4" : "translate-x-4"} translate-y-1 opacity-55`
        }`}
      >
        {label}
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 44 24"
        className={`h-6 w-11 text-current transition-all duration-300 ease-in-out ${
          isLeft ? "text-violet-500" : "text-rose-500"
        } ${
          active
            ? `${isLeft ? "translate-x-2 rotate-[-8deg]" : "-translate-x-2 rotate-[8deg]"} opacity-100`
            : `${isLeft ? "-translate-x-2 rotate-[-2deg]" : "translate-x-2 rotate-[2deg]"} opacity-50`
        }`}
      >
        {isLeft ? (
          <path
            d="M4 12H38M38 12L28 4M38 12L28 20"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M40 12H6M6 12L16 4M6 12L16 20"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </div>
  );
}

function YouCursor({ active, position }) {
  return (
    <div
      className="pointer-events-none absolute hidden lg:block"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div
        className={`relative transition-all duration-500 ease-out ${
          active ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 16"
          className="absolute -left-4 -top-3 h-4 w-5 -rotate-[18deg] text-rose-500"
        >
          <path d="M2 2H18L8 14L2 2Z" fill="currentColor" />
        </svg>
        <div className="rounded-full bg-rose-500 px-4 py-3 text-sm font-semibold leading-none text-white shadow-[0_14px_30px_rgba(15,23,42,0.12)]">
          YOU
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 78, y: 50 });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 1800);
    } catch {
      setIsCopied(false);
    }
  };

  const handleMouseMove = (event) => {
    const card = cardRef.current;

    if (!card) {
      return;
    }

    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    setCursorPosition({
      x: Math.min(90, Math.max(10, x)),
      y: Math.min(82, Math.max(18, y)),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCursorPosition({ x: 78, y: 50 });
  };

  return (
    <section id="contact" className="bg-[#0d0d0f] px-6 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-[32px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.03)_100%)] px-8 py-20 text-center shadow-[0_28px_70px_rgba(0,0,0,0.28)] sm:px-10"
          onMouseEnter={() => setIsHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <ArrowBadge label="Vidhan" side="left" active={isHovered} />
          <YouCursor active={isHovered} position={cursorPosition} />

          <div className="relative mx-auto max-w-3xl">
            <h2 className="text-4xl font-semibold leading-[0.95] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
              building products? let&apos;s talk.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/65">
              If you&apos;re building something interesting, I&apos;d love to work together.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex scale-100 items-center gap-3 rounded-full border border-white/12 bg-white/8 px-5 py-3 text-sm font-medium text-white shadow-[0_10px_25px_rgba(0,0,0,0.18)] transition-all duration-300 ease-in-out hover:scale-105 hover:bg-white/10 hover:shadow-[0_18px_40px_rgba(0,0,0,0.24)]"
              >
                <span>{isCopied ? "Copied to clipboard" : email}</span>
                <span className="text-white/70">
                  <CopyIcon />
                </span>
              </button>

              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-medium text-black shadow-[0_14px_30px_rgba(0,0,0,0.18)] transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.24)]"
              >
                More about me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
