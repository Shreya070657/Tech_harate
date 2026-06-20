import React, { useState, useEffect, useRef } from "react";
import heroBackground from "./Image/Hero_background.webp";
import heroBackgroundMob from "./Image/Hero_Back_Mob.webp";
import heroBackgroundIPad from "./Image/Background_iPad.webp";
import logo from "./Image/MicroDegree.png";
export default function Hero2() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isContributeHovered, setIsContributeHovered] = useState(false);
  const [isResourcesHovered, setIsResourcesHovered] = useState(false);
  const [isHamburgerHovered, setIsHamburgerHovered] = useState(false);
  const [hoveredItemIndex, setHoveredItemIndex] = useState(null);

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

          .banner-text {
            font-size: 13px;
            font-weight: 600;
            flex-direction: row;
            flex-wrap: wrap;
            justify-content: center;
            gap: 6px;
            white-space: normal;
            overflow: visible;
            text-overflow: unset;
            padding: 6px 12px;
            line-height: 1.6;
          }

          .banner-text span,
          .banner-text a {
            white-space: normal;
            word-break: break-word;
          }

          .banner-container {
            padding: 8px 8px;
          }
        }

        /* ── IPAD BANNER FIX (769px – 1024px) ── */
        @media (min-width: 769px) and (max-width: 1024px) {

          .banner-text {
            font-size: 15px;
            flex-direction: row;
            flex-wrap: wrap;
            justify-content: center;
            gap: 6px;
            white-space: normal;
            overflow: visible;
            text-overflow: unset;
            padding: 6px 16px;
            line-height: 1.6;
          }

          .banner-text span,
          .banner-text a {
            white-space: normal;
            word-break: break-word;
          }

          .banner-container {
            padding: 6px 12px;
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
            background-image: linear-gradient(rgba(245,237,224,0.75), rgba(245,237,224,0.45)), url(${heroBackgroundMob}) !important;
            background-size: cover !important;
            background-position: center !important;
            background-color: #fdf6ec !important;
            min-height: unset !important;
            padding-bottom: calc(100vw * 0.02) !important;
          }
        }

        /* ── IPAD HERO BACKGROUND (769px – 1024px) ── */
        @media (min-width: 769px) and (max-width: 1024px) {
          .hero-section {
            background-image: linear-gradient(rgba(245,237,224,0.60), rgba(245,237,224,0.35)), url(${heroBackgroundIPad}) !important;
            background-size: cover !important;
            background-position: center !important;
          }
        }

      `}</style>

      {/* NAVBAR */}

      <header className="bg-white border-b border-gray-200 sticky top-0 z-50" ref={containerRef}>

        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-2 sm:gap-4 overflow-visible">

          {/* LOGO */}

          <a href="/" className="flex flex-col items-start ml-5 md:ml-0">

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
              href="https://tally.so/r/Bz2BrN"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex"
              onMouseEnter={() => setIsContributeHovered(true)}
              onMouseLeave={() => setIsContributeHovered(false)}
              style={{
                textDecoration: "none",
                alignItems: "center",
                gap: "6px",
                padding: "8px 18px",
                border: "none",
                borderRadius: "999px",
                background: isContributeHovered ? "#041b3f" : "#e8f0fe",
                color: isContributeHovered ? "#ffffff" : "#041b3f",
                fontSize: "clamp(14px, 1.2vw, 16px)",
                fontWeight: 700,
                fontFamily: "'Inter', sans-serif",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "background 0.18s, color 0.18s, box-shadow 0.18s",
                boxShadow: isContributeHovered
                  ? "0 2px 10px rgba(26, 86, 219, 0.2)"
                  : "none",
              }}
            >

              <span className="nav-btn-label hidden md:flex" style={{ color: "inherit", fontFamily: "inherit", fontWeight: "inherit" }}>
                Apply as a Contributor
              </span>

            </a>

            {/* RESOURCES */}

            <div className="relative">

              {/* DESKTOP BUTTON */}
              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                onMouseEnter={() => setIsResourcesHovered(true)}
                onMouseLeave={() => setIsResourcesHovered(false)}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                className="hidden md:inline-flex"
                style={{
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 18px",
                  border: "none",
                  borderRadius: "999px",
                  background: isResourcesHovered ? "#041b3f" : "#e8f0fe",
                  color: isResourcesHovered ? "#ffffff" : "#041b3f",
                  fontSize: "clamp(14px, 1.2vw, 16px)",
                  fontWeight: 700,
                  fontFamily: "'Inter', sans-serif",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "background 0.18s, color 0.18s, box-shadow 0.18s",
                  boxShadow: isResourcesHovered ? "0 2px 10px rgba(26, 86, 219, 0.2)" : "none",
                }}
              >

                <span className="nav-btn-label" style={{ color: "inherit", fontFamily: "inherit", fontWeight: "inherit" }}>
                  Resources
                </span>

                <svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor"
                  style={{ transition: "transform 0.2s", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>

              </button>

              {/* MOBILE HAMBURGER BUTTON */}
              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                onMouseEnter={() => setIsHamburgerHovered(true)}
                onMouseLeave={() => setIsHamburgerHovered(false)}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                className="inline-flex md:hidden"
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "8px 12px",
                  border: "none",
                  borderRadius: "999px",
                  background: isHamburgerHovered ? "#041b3f" : "#e8f0fe",
                  color: isHamburgerHovered ? "#ffffff" : "#041b3f",
                  cursor: "pointer",
                  transition: "background 0.18s, color 0.18s, box-shadow 0.18s",
                  boxShadow: isHamburgerHovered ? "0 2px 10px rgba(4, 27, 63, 0.2)" : "none",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  {isOpen ? (
                    <>
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </>
                  ) : (
                    <>
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </>
                  )}
                </svg>
              </button>

              {/* DROPDOWN */}
              {isOpen && (
                <div
                  role="menu"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    right: 0,
                    background: "#ffffff",
                    border: "0.5px solid #d1d5db",
                    borderRadius: "12px",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                    minWidth: "235px",
                    zIndex: 100,
                    overflow: "hidden",
                    animation: "popIn 0.15s ease",
                  }}
                >

                  <a
                    href="https://tally.so/r/Bz2BrN"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "12px 16px",
                      textDecoration: "none",
                      color: "#041b3f",
                      fontSize: 13,
                      fontWeight: 500,
                      borderBottom: "0.5px solid #f0f0f0",
                      transition: "background 0.15s",
                      background: hoveredItemIndex === 0 ? "#e8f0fe" : "transparent"
                    }}
                    onMouseEnter={() => setHoveredItemIndex(0)}
                    onMouseLeave={() => setHoveredItemIndex(null)}
                    role="menuitem"
                  >
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 7,
                        background: "#e8f0fe",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 15,
                        flexShrink: 0,
                        color: "#041b3f",
                      }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </div>
                    Apply as a Contributor
                  </a>

                  <a
                    href="https://www.microdegree.work/it-salary-growth-calculator"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "12px 16px",
                      textDecoration: "none",
                      color: "#041b3f",
                      fontSize: 13,
                      fontWeight: 500,
                      borderBottom: "0.5px solid #f0f0f0",
                      transition: "background 0.15s",
                      background: hoveredItemIndex === 1 ? "#e8f0fe" : "transparent"
                    }}
                    onMouseEnter={() => setHoveredItemIndex(1)}
                    onMouseLeave={() => setHoveredItemIndex(null)}
                    role="menuitem"
                  >
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 7,
                        background: "#e8f0fe",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 15,
                        flexShrink: 0,
                        color: "#041b3f",
                      }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                        <line x1="8" y1="6" x2="16" y2="6" />
                        <line x1="16" y1="14" x2="16" y2="18" />
                        <path d="M16 10h.01" />
                        <path d="M12 10h.01" />
                        <path d="M8 10h.01" />
                        <path d="M12 14h.01" />
                        <path d="M8 14h.01" />
                        <path d="M12 18h.01" />
                        <path d="M8 18h.01" />
                      </svg>
                    </div>
                    Salary Calculators
                  </a>

                  <a
                    href="https://www.microdegree.work/blog"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "12px 16px",
                      textDecoration: "none",
                      color: "#041b3f",
                      fontSize: 13,
                      fontWeight: 500,
                      transition: "background 0.15s",
                      background: hoveredItemIndex === 2 ? "#e8f0fe" : "transparent"
                    }}
                    onMouseEnter={() => setHoveredItemIndex(2)}
                    onMouseLeave={() => setHoveredItemIndex(null)}
                    role="menuitem"
                  >
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 7,
                        background: "#e8f0fe",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 15,
                        flexShrink: 0,
                        color: "#041b3f",
                      }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <polyline points="10 9 9 9 8 9" />
                      </svg>
                    </div>
                    Blogs
                  </a>

                </div>
              )}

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
            Join Community →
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