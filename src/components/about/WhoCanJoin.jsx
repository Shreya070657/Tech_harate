
import { useRef, useEffect } from "react";
import {
  GraduationCap,
  Handshake,
  Compass,
  Heart,
  Mic,
  ChevronRight,
} from "lucide-react";

/* ─────────────────────────────────────────────
   Role data — icons unchanged from before
───────────────────────────────────────────── */
const roles = [
  { title: "Learners", icon: GraduationCap },
  { title: "Contributors", icon: Handshake },
  { title: "Mentors", icon: Compass },
  { title: "Volunteers", icon: Heart },
  { title: "Guest Speakers", icon: Mic },
];

/* ─────────────────────────────────────────────
   Inline keyframe — keeps animation co-located,
   no extra library import needed
───────────────────────────────────────────── */
const ANIM_STYLE = `
  @keyframes wcj-slide-in {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0);    }
  }
  .wcj-card {
    opacity: 0;
    /* Cards are invisible by default until JS triggers animation */
  }
  .wcj-card.wcj-animate {
    animation: wcj-slide-in 450ms ease-out forwards;
  }
  @media (prefers-reduced-motion: reduce) {
    .wcj-card.wcj-animate {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
  .wcj-glow {
    background: radial-gradient(ellipse at center, rgba(245,185,60,0.08) 0%, transparent 70%);
  }
  @media (min-width: 1024px) {
    .wcj-glow {
      background: radial-gradient(ellipse at center, rgba(245,185,60,0.13) 0%, transparent 70%);
    }
  }
`;

export default function WhoCanJoin() {
  const listRef = useRef(null);

  /* ── IntersectionObserver: stagger cards on enter (once) ── */
  useEffect(() => {
    const container = listRef.current;
    if (!container) return;

    const cards = container.querySelectorAll(".wcj-card");

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();

        cards.forEach((card, i) => {
          card.style.animationDelay = `${i * 120}ms`;
          card.classList.add("wcj-animate");
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{ANIM_STYLE}</style>

      <section className="bg-[#F7F6F2] py-12 px-4 md:py-24 md:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">

          {/* ── Two-column grid ── */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-20">

            {/* ══════════════════════════════════
                LEFT — stacked role cards
            ══════════════════════════════════ */}
            <div className="order-2 lg:order-none w-full lg:w-[45%] relative wcj-glow">
              <div
                ref={listRef}
                className="flex flex-col gap-2.5 lg:gap-4 w-full lg:w-fit lg:mx-auto items-stretch"
              >
                {roles.map(({ title, icon: Icon }) => (
                  <div
                    key={title}
                    className="wcj-card relative flex items-center gap-4 bg-white rounded-full px-4 py-3 lg:px-5 lg:py-[14px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] overflow-hidden"
                  >
                    {/* Warm amber left-edge glow */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full"
                      style={{
                        background:
                          "linear-gradient(to right, rgba(245,180,60,0.18), transparent 45%)",
                      }}
                    />

                    {/* Icon badge */}
                    <span
                      className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#c47f10]"
                      style={{
                        background:
                          "radial-gradient(circle, #FFE0A0, #F5C06A)",
                      }}
                    >
                      <Icon size={20} />
                    </span>

                    {/* Role name */}
                    <span
                      className="relative z-10 flex-1 text-[18px] font-semibold"
                      style={{ color: "#1a2a4a" }}
                    >
                      {title}
                    </span>

                    {/* Chevron */}
                    <ChevronRight
                      size={18}
                      className="relative z-10 shrink-0 text-gray-400 ml-4"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* ══════════════════════════════════
                RIGHT — static content
            ══════════════════════════════════ */}
            <div className="contents lg:block w-full lg:w-[55%]">

              <div className="order-1 lg:order-none">
                {/* Eyebrow */}
                <p
                  className="uppercase font-semibold mb-5"
                  style={{
                    color: "#D68A2E",
                    fontSize: "13px",
                    letterSpacing: "0.10em",
                  }}
                >
                  Who Can Join
                </p>

                {/* Heading */}
                <h2
                  className="font-bold leading-tight mb-4 text-[24px] md:text-[32px] lg:text-[clamp(2.5rem,5vw,4rem)]"
                  style={{ color: "#06164F" }}
                >
                  There's a seat
                  <br />
                  <span style={{ color: "#D68A2E" }}>for every ಕನ್ನಡಿಗ.</span>
                </h2>

                {/* Orange divider */}
                <div
                  className="mb-6"
                  style={{
                    width: "48px",
                    height: "2px",
                    backgroundColor: "#c94f0c",
                    borderRadius: "9999px",
                  }}
                />

                {/* Description */}
                <p
                  className="mb-10 text-gray-700"
                  style={{ fontSize: "16px", lineHeight: "1.7" }}
                >
                  Whether you're here to learn, teach, speak, mentor, or give
                  back — you belong here. Tech Harate is built for every Kannada
                  speaker who wants to grow and make an impact.
                </p>
              </div>

              {/* CTA */}
              <div className="order-3 lg:order-none w-full">
                <a
                  href="https://tally.so/r/xXa4E9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full md:w-auto items-center justify-center bg-[#041B3F] hover:bg-[#1E3A8A] transition-all duration-300 text-white text-base sm:text-lg font-semibold px-6 sm:px-10 py-4 sm:py-5 rounded-full shadow-[0_15px_35px_rgba(29,78,216,0.20)] hover:scale-105"
                >
                  Join Our Community →
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}