
import React from "react";
import heroBackground from "../../assets/images/Hero_background.webp";
import heroBackgroundMob from "../../assets/images/Hero_Back_Mob.webp";
import heroBackgroundIPad from "../../assets/images/Background_iPad.webp";

export default function Hero2() {
  return (
    <div>
      <style>{`
        .newsletter-hint {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 12px;
          font-size: 13px;
          color: #6b7280; /* or your muted text color */
          justify-content: center;
        }

        .newsletter-hint svg {
          color: #c94f0c; /* your brand orange */
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .hero-section {
            background-image: linear-gradient(rgba(245,237,224,0.75), rgba(245,237,224,0.45)), url(${heroBackgroundMob}) !important;
            background-size: cover !important;
            background-position: center !important;
            background-color: #fdf6ec !important;
            min-height: unset !important;
            padding-bottom: calc(100vw * 0.02) !important;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .hero-section {
            background-image: linear-gradient(rgba(245,237,224,0.60), rgba(245,237,224,0.35)), url(${heroBackgroundIPad}) !important;
            background-size: cover !important;
            background-position: center !important;
          }
        }
      `}</style>

      {/* HERO */}
      <main
        className="hero-section relative overflow-hidden flex items-center justify-center w-full"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundColor: "#ffffff",
          minHeight: "620px",
          width: "100%",
        }}
      >
        {/* BOTTOM FADE */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: "80px",
            background: "linear-gradient(to bottom, transparent, #ffffff)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* CONTENT */}
        <div
          className="max-w-4xl mx-auto px-5 py-16 relative flex flex-col items-center text-center"
          style={{ zIndex: 2 }}
        >
          {/* HEADING */}
          <h1
            className="leading-tight select-none"
            style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: "clamp(36px, 6vw, 84px)",
              fontWeight: "800",
              lineHeight: 1.3,
            }}
          >
            <span
              style={{
                display: "block",
                color: "rgb(10, 38, 82)",
              }}
            >
              ಕನ್ನಡಿಗರ
            </span>
            <span
              style={{
                display: "block",
                color: "#ec5519ff",
              }}
            >
              Tech Community
            </span>
          </h1>

          {/* DIVIDER */}
          <div className="flex items-center justify-center gap-4 w-full my-6">
            <div className="h-[1px] w-20 sm:w-32 bg-gradient-to-r from-transparent to-[#f97316]"></div>
            <span className="text-[#f97316] text-xl">✦</span>
            <div className="h-[1px] w-20 sm:w-32 bg-gradient-to-l from-transparent to-[#f97316]"></div>
          </div>

          {/* SUBTEXT */}
          <p
            className="max-w-2xl leading-relaxed mb-8"
            style={{
              color: "#363d4b",
              fontSize: "clamp(16px, 2.2vw, 22px)",
              fontWeight: "normal",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Kannada-first tech community where Kannada IT professionals learn,
            build, grow, and unlock better opportunities.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                window.open("https://tally.so/r/xXa4E9", "_blank")
              }
              className="bg-[rgb(4,27,63)] hover:bg-[#1E3A8A] transition-all duration-300 text-white font-semibold px-6 sm:px-8 py-3 rounded-3xl shadow-md hover:scale-105"
              style={{
                fontSize: "clamp(14px, 1.5vw, 18px)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Join Our Community
            </button>

            <a
              href="#events"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("activate-upcoming-tab")
                );
              }}
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-3 border-2 border-[#f97316] text-[#f97316] rounded-full font-bold hover:border-[#ea580c] shadow-md hover:scale-105 transition-all duration-350"
              style={{
                fontSize: "clamp(14px, 1.5vw, 16px)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3M3 11h18M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Upcoming Events
            </a>
          </div>

          {/* ✅ Add this newsletter hint */}
          <p className="newsletter-hint">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2">
              <rect x="2" y="6" width="20" height="16" rx="2" />
              <path d="m2 7 10 7 10-7" />
            </svg>
            Get updates on Meet Ups, Tech News, careers, webinars & free resources — straight to your inbox.
          </p>
        </div>
      </main>
    </div>
  );
}