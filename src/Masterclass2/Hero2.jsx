import React, { useState, useEffect, useRef } from "react";
import heroBackground from "./Image/Hero_background.png";
import logo from "./Image/MicroDegree.png";

export default function Hero2() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 0);
    }

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <style>{`

        /* BANNER */

        .banner-container {
    padding: 6px 0 !important;
  }
  .banner-text {
    font-size: 18px;
    font-weight: 600;
    padding: 2px 4px;
    text-align: center;
    width: 100%;
    justify-content: center;
  }


        @media (max-width: 768px) {

          .banner-text {
            font-size: 14px;
            font-weight: 600;

            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;

            padding: 8px 12px;
          }

          .banner-container {
            padding: 6px 6px;
          }
        }
        .nav-right-wrapper {
    padding-right: 4px;
  }

        /* BUTTON */

        .resources-button {
          background: #ffffff;

          border: 2px solid #dfccbf;

          color: #1a1a6e;

          font-weight: 700;

          border-radius: 999px;

          padding: 8px 16px;

          display: inline-flex;
          align-items: center;
          gap: 8px;

          cursor: pointer;

          transition:
            transform 120ms ease,
            box-shadow 120ms ease;
        }

        .resources-button:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
        }

        .resources-button:focus {
          outline: none;
          box-shadow: 0 2px 6px rgba(224,123,57,0.12);
        }

        /* DROPDOWN */

        .chevron {
          display: inline-block;
          transition: transform 180ms ease;
        }

        .chevron.open {
          transform: rotate(180deg);
        }

        .dropdown-panel {
          position: absolute;

          right: 0;

          margin-top: 8px;

          width: 220px;

          background: #ffffff;

          border: 2px solid #dfccbf;

          border-radius: 14px;

          box-shadow: 0 8px 24px rgba(9,12,30,0.08);

          opacity: 0;

          transform: translateY(-8px);

          pointer-events: none;

          transition:
            opacity 200ms ease,
            transform 200ms ease;

          z-index: 40;
        }

        .dropdown-panel.open {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }

        .dropdown-item {
          display: block;

          padding: 10px 14px;

          color: #1a1a6e;

          text-decoration: none;

          font-weight: 600;

          transition:
            background 160ms ease,
            color 160ms ease;
        }

        .dropdown-item + .dropdown-item {
          border-top: 1px solid rgba(0,0,0,0.06);
        }

        .dropdown-item:hover {
          color: #e07b39;
          background: #ffffff;
        }
        
        /* ── MOBILE NAV BUTTON FIX ── */
        @media (max-width: 520px) {
          .resources-button {
          padding: 5px 10px;
        }
        .nav-btn-label {
          font-size: 13px !important;
        }
      }

        @media (max-width: 380px) {
          .resources-button {
          padding: 4px 7px;
        }
        .nav-btn-label {
          font-size: 11px !important;
          }
        }

        /* ── MOBILE HERO BACKGROUND FIX ── */
        @media (max-width: 768px) {
          .hero-section {
            background-size: 100% auto !important;
            background-position: bottom center !important;
            background-color: #fdf6ec !important;
            min-height: unset !important;
            padding-bottom: calc(100vw * 0.02) !important;
          }
        }

      `}</style>

      {/* NAVBAR */}

      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-2 sm:gap-4 overflow-visible">

          {/* LOGO */}

          <a href="/" className="flex flex-col items-start">

            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "1px",
              }}
            >

              <span
                style={{
                  fontSize: "clamp(22px, 2.5vw, 28px)",
                  fontWeight: "750",
                  color: "#000092",
                  fontFamily: "'Sora', sans-serif",
                }}
              >
                Tech.
              </span>

              <span
                style={{
                  fontSize: "clamp(22px, 2.5vw, 28px)",
                  fontWeight: "800",
                  color: "#ff4700",
                  fontFamily: "'Sora', sans-serif",
                }}
              >
                ಹರಟೆ
              </span>

            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                marginTop: "-1px",
                paddingLeft: "15px",
              }}
            >

              <span
                style={{
                  fontSize: "clamp(10px, 1vw, 12px)",
                  color: "#6b7280",
                  fontWeight: "400",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                by
              </span>

              <img
                src={logo}
                alt="MicroDegree"
                style={{
                  height: "15px",
                  width: "auto",
                  objectFit: "contain",
                  mixBlendMode: "multiply",
                }}
              />

            </div>

          </a>

          {/* RIGHT NAV */}

          <div className="nav-right-wrapper flex items-center gap-3">

            {/* CONTRIBUTE BUTTON */}

            <a
              href="https://tally.so/r/Bz2BrN" target="_blank" rel="noopener noreferrer"
              style={{
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                padding: "6px 12px",
                border: "1.5px solid #e07b39",
                borderRadius: "999px",
                background: "#ffffff",
                cursor: "pointer",
              }}
            >

              <span className="nav-btn-label" style={{ fontSize: "clamp(14px, 1.2vw, 16px)", fontWeight: 700, color: "#1a1a6e", fontFamily: "'Sora', sans-serif" }}>
                Contribute
              </span>

            </a>

            {/* RESOURCES */}

            <div className="relative" ref={containerRef}>

              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                className=""
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "6px 12px",
                  border: "1.5px solid #e07b39",
                  borderRadius: "999px",
                  background: "#ffffff",
                  cursor: "pointer",
                }}
              >

                <span className="nav-btn-label" style={{ fontSize: "clamp(14px, 1.2vw, 16px)", fontWeight: 700, color: "#1a1a6e", fontFamily: "'Sora', sans-serif" }}>
                  Resources
                </span>

                <span
                  className={`chevron ${isOpen ? "open" : ""
                    }`}
                  aria-hidden="true"
                >

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>

                </span>

              </button>

              {/* DROPDOWN */}

              <div
                role="menu"
                className={`dropdown-panel ${isOpen ? "open" : ""
                  }`}
                aria-hidden={!isOpen}
              >

                <a
                  href="https://www.microdegree.work/it-salary-growth-calculator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dropdown-item"
                  role="menuitem"
                >
                  Salary Calculators
                </a>

                <a
                  href="https://www.microdegree.work/blog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dropdown-item"
                  role="menuitem"
                >
                  Blogs
                </a>

              </div>

            </div>

          </div>

        </div>

      </header>

      {/* ANNOUNCEMENT BAR */}

      <div
        className="w-full text-center banner-container"
        style={{
          position: isScrolled ? "fixed" : "static",
          top: isScrolled ? 0 : "auto",
          left: isScrolled ? 0 : "auto",
          right: isScrolled ? 0 : "auto",
          width: isScrolled ? "100%" : "auto",
          zIndex: isScrolled ? 40 : "auto",

          backgroundColor: "rgb(9, 3, 67)",

          borderTop: "1px solid #FDDDD0",
          borderBottom: "1px solid #FDDDD0",

          paddingTop: "6px",
          paddingBottom: "6px",

          transition: "position 0.3s ease",
        }}
      >

        <p
          className="text-lg font-bold text-white flex items-center justify-center gap-2 banner-text"
          style={{
            fontFamily: "'Inter', sans-serif",
          }}
        >

          <span>
            ⏰ Next Tech.ಹರಟೆ - 27th June 2026
          </span>

          <a
            href="https://tally.so/r/xXa4E9"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold"
            style={{
              color: "#ff4400ff",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Register Now →
          </a>

        </p>

      </div>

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

            background:
              "linear-gradient(to bottom, transparent, #ffffff)",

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
              ಕನ್ನಡದ First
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

            <span className="text-[#f97316] text-xl">
              ✦
            </span>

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
            Kannada-first tech community where Kannada IT
            professionals learn, build, grow, and unlock
            better opportunities.
          </p>

          {/* CTA */}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

            <button
              type="button"
              onClick={() =>
                window.open(
                  "https://tally.so/r/xXa4E9",
                  "_blank"
                )
              }
              className="bg-[rgb(4,27,63)] hover:bg-[#1E3A8A] transition-all duration-300 text-white font-semibold px-6 sm:px-8 py-3 rounded-2xl shadow-md hover:scale-105"
              style={{
                fontSize: "clamp(14px, 1.5vw, 18px)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Register For Free
            </button>

            <a
              href="#events"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent(
                    "activate-upcoming-tab"
                  )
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

        </div>

      </main>

    </div>
  );
}