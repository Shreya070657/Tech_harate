
import { useState, useEffect, useRef, useCallback } from "react";
import LazyImage from "../LazyImage";

import img1 from "../../assets/images/1.webp";
import img2 from "../../assets/images/2.webp";
import img4 from "../../assets/images/4.webp";
import img5 from "../../assets/images/5.webp";

const IMAGES = [
  { src: img1, alt: "Tech Harate community event 1" },
  { src: img2, alt: "Tech Harate community event 2" },
  { src: img4, alt: "Tech Harate community event 3" },
  { src: img5, alt: "Tech Harate community event 4" },
];

const INTERVAL = 2000;
const DURATION = 600;

/* ── Inline styles for the diagonal clip-path wipe ── */
const carouselStyles = `
  @keyframes diagonalWipe {
    0%   { clip-path: polygon(0% 0%, 0% 0%, 0% 0%); transform: scale(1.05); }
    100% { clip-path: polygon(0% 0%, 200% 0%, 0% 200%); transform: scale(1); }
  }

  @media (prefers-reduced-motion: reduce) {
    .carousel-enter { animation: none !important; }
  }

  .carousel-enter {
    animation: diagonalWipe ${DURATION}ms ease-in-out forwards;
  }
`;

export default function About1() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [pending, setPending] = useState(null); // next index to show
  const timerRef = useRef(null);
  const hovered = useRef(false);

  /* ── Navigate to a specific slide ── */
  const goTo = useCallback(
    (idx) => {
      if (animating || idx === current) return;
      setAnimating(true);
      setPending(idx);
    },
    [animating, current]
  );

  /* ── After animation ends, commit the slide swap ── */
  const onAnimationEnd = useCallback(() => {
    setCurrent(pending);
    setPending(null);
    setAnimating(false);
  }, [pending]);

  /* ── Autoplay timer ── */
  const startTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!hovered.current) {
        setCurrent((c) => {
          const next = (c + 1) % IMAGES.length;
          setAnimating(true);
          setPending(next);
          return c; // keep current until animation ends
        });
      }
    }, INTERVAL);
  }, []);

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [startTimer]);

  /* ── Reset timer when user clicks a dot ── */
  const handleDot = (idx) => {
    goTo(idx);
    startTimer();
  };

  return (
    <>
      <style>{carouselStyles}</style>

      <section className="relative overflow-hidden overflow-x-hidden bg-[#F8F6F1] py-12 px-4 md:py-20 md:px-6 lg:py-24 lg:px-6">
        {/* Dotted Pattern */}
        <div className="absolute left-8 top-12 grid grid-cols-6 gap-3 opacity-30">
          {[...Array(24)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#E9DCC4]" />
          ))}
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 lg:gap-x-20 gap-y-6 lg:gap-y-20 items-center">

            {/* ── Left: Carousel ── */}
            <div className="relative order-2 md:order-none">
              {/* Card wrapper — sized by the image's natural ratio */}
              <div
                className="relative rounded-[32px] shadow-2xl overflow-hidden w-full"
                style={{ aspectRatio: "4/3" }}
                onMouseEnter={() => { hovered.current = true; }}
                onMouseLeave={() => { hovered.current = false; }}
              >
                {/* Base (current) image */}
                <LazyImage
                  src={IMAGES[current].src}
                  alt={IMAGES[current].alt}
                  className="absolute inset-0 w-full h-full object-cover"
                  aboveFold={true}
                />

                {/* Incoming (animating) image — diagonal wipe on top */}
                {animating && pending !== null && (
                  <LazyImage
                    key={pending}
                    src={IMAGES[pending].src}
                    alt={IMAGES[pending].alt}
                    className="absolute inset-0 w-full h-full object-cover carousel-enter"
                    onAnimationEnd={onAnimationEnd}
                  />
                )}

                {/* Dot indicators */}
                <div
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 z-10"
                  role="tablist"
                  aria-label="Carousel indicators"
                >
                  {IMAGES.map((_, idx) => (
                    <button
                      key={idx}
                      role="tab"
                      aria-selected={idx === (pending ?? current)}
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => handleDot(idx)}
                      className="flex items-center justify-center cursor-pointer"
                      style={{
                        width: idx === (pending ?? current) ? "40px" : "32px",
                        height: "32px",
                        background: "transparent",
                        border: "none",
                        padding: 0,
                      }}
                    >
                      {/* <span
                        style={{
                          width: idx === (pending ?? current) ? "24px" : "8px",
                          height: "8px",
                          borderRadius: "9999px",
                          backgroundColor:
                            idx === (pending ?? current)
                              ? "#D68A2E"
                              : "rgba(255,255,255,0.6)",
                          transition: "width 300ms ease, background-color 300ms ease",
                        }}
                      /> */}
                    </button>
                  ))}
                </div>
              </div>

              {/* Floating badge — stays on top of the carousel */}
              {/* <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 lg:-bottom-8 lg:-right-8 bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-xl z-20">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#D58A28]">30L+</h3>
                <p className="text-[10px] md:text-xs lg:text-base text-gray-600 font-medium">Kannada IT Professionals</p>
              </div> */}
            </div>

            {/* ── Right Content ── */}
            <div className="contents md:block">
              {/* Heading Block */}
              <div className="order-1 md:order-none">
                <p
                  style={{
                    color: "#D68A2E",
                    fontSize: "14px",
                    fontWeight: 600,
                    letterSpacing: "0.10em",
                    textTransform: "uppercase",
                    marginBottom: "20px",
                  }}
                >
                  Our Story
                </p>

                <h1 className="text-[26px] md:text-[34px] lg:text-5xl xl:text-5xl font-bold leading-tight text-[#06164F] mb-2 md:mb-10">
                  About Tech{" "}
                  <span className="text-[#D68A2E]">Harate</span>
                </h1>
              </div>

              {/* Text Block */}
              <div className="order-3 md:order-none space-y-6 md:space-y-8 text-base md:text-lg leading-[1.7] md:leading-9 text-gray-700">
                <p>
                  This community is being built with a volunteer-first approach where
                  experienced professionals, mentors, founders, engineers, architects,
                  and leaders come together to support one another through meetups,
                  sessions, mentorship, career guidance, and deep-tech learning in a
                  simple and accessible way.
                </p>

                <p>
                  Most importantly, Tech Harate will always remain a free and
                  community-driven platform.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}