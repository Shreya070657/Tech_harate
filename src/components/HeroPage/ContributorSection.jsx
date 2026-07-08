
import React from "react";
import EbookBg from "../../assets/images/Contribg.webp";

export default function ContributorSection() {
  return (
    <section
      id="contributor"
      className="contributor-section relative overflow-hidden w-full py-16 lg:py-24 px-5"
      style={{
        backgroundImage: `
          linear-gradient(
            to right,
            rgba(255, 255, 255, 0.2) 0%,
            rgba(255, 255, 255, 0.21) 45%,
            rgba(255, 255, 255, 0.27) 100%
          ),
          url(${EbookBg})
        `,
        backgroundSize: "105% auto",
        backgroundPosition: "70% center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <style>{`
        @media (max-width: 640px) {
          .contributor-section {
            background-image: none !important;
            background-color: #FAF3EC !important;
          }
        }
      `}</style>

      {/* Top fade */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "160px",
          background: "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0) 100%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Bottom fade */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "160px",
          background: "linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0) 100%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#1B2B6B] text-sm font-bold mb-8">
          <span>Build with us</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#06164F] max-w-4xl">
          Want to be a{" "}
          <span className="text-[#D68A2E]">
            contributor?
          </span>
        </h1>

        {/* Underline */}
        <div className="flex items-center gap-3 mt-8 mb-8">
          <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>

          <div className="w-3 h-3 rotate-45 border-2 border-[#D68A2E]"></div>

          <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>
        </div>

        {/* Description */}
        <p className="text-lg sm:text-xl leading-8 text-[#28313d] max-w-3xl">
          Tech Harate is built by the community, for the community.
          If you want to teach, host, or just lend a hand at the next meetup —
          we'd love to hear from you.
        </p>

        {/* CTA */}
        <div className="mt-12">
          <a
            href="https://tally.so/r/dWkYZd"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#041B3F] hover:bg-[#1E3A8A] transition-all duration-300 text-white text-lg sm:text-xl font-semibold px-10 py-5 rounded-full shadow-[0_15px_35px_rgba(29,78,216,0.20)] hover:scale-105"
          >
            Apply to contribute →
          </a>
        </div>

      </div>
    </section>
  );
}