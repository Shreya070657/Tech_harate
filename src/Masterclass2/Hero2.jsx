import React, { useEffect, useState, useRef } from "react";
import n1 from "./Image/n1.webp";
import n2 from "./Image/n2.webp";
import n3 from "./Image/n3.webp";
import n4 from "./Image/n4.webp";
import n5 from "./Image/1.webp";
import n6 from "./Image/2.webp";
import n7 from "./Image/4.webp";
import n8 from "./Image/5.webp";
import back1 from "./Image/Back1.png";
// import back2 from "./Image/back2.png";
import logo from "./Image/MicroDegree.png";

const slides = [
  { img: n1 },
  { img: n2 },
  { img: n3 },
  { img: n4 },
  { img: n5 },
  { img: n6 },
  { img: n7 },
  { img: n8 },
];

export default function Hero2() {
  const [current, setCurrent] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, []);

  const restart = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % slides.length);
    }, 5000);
  };

  return (
    <div>
      <style>{`
        @keyframes slide-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }

        .animate-slide-zoom {
          animation: slide-zoom 5s ease-in-out forwards;
        }

        .nav-link {
          transition: background 0.2s ease;
          padding: 6px 12px;
          display: inline-flex;
          align-items: center;
          color: rgb(4, 27, 63);
        }

        .nav-link:hover {
          background: #FFF0E8;
          border-radius: 6px;
        }

        /* Announcement banner: prevent wrapping and adjust mobile font sizes */
        .banner-container {
          overflow: hidden;
        }

        .banner-text {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-wrap: nowrap;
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

          /* Reduce container horizontal padding on smaller screens to keep text on one line */
          .banner-container {
            padding: 8px 6px;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <a href="https://www.microdegree.work/" className="flex items-center">
            <img
              src={logo}
              alt="MicroDegree Logo"
              loading="lazy"
              className="max-w-[220px] h-auto object-contain"
            />
          </a>

          {/* Right Actions */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href="tel:08047109999"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3F4F6] text-[#1B3A6B] font-semibold hover:bg-gray-300 hover:ring-2 hover:ring-[#1a56db] transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>

              <span className="text-lg whitespace-nowrap">
                0804-710-9999
              </span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 text-gray-700"
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <nav className="md:hidden bg-white border-t border-gray-100 py-3 px-5">
            <ul className="flex flex-col gap-2">
              <li className="pt-2 border-t border-gray-100">
                <a
                  href="tel:08047109999"
                  className="flex items-center gap-2 px-3 py-2 rounded-md bg-[#F3F4F6] text-[#1B3A6B] font-semibold"
                >
                  📞 0804-710-9999
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {/* ANNOUNCEMENT BAR */}
      <div
        className="w-full text-center py-3 px-8 banner-container"
        style={{
          backgroundColor: "rgb(9, 3, 67)",
          borderTop: "1px solid #FDDDD0",
          borderBottom: "1px solid #FDDDD0",
        }}
      >
        <p className="text-lg font-bold text-white flex items-center justify-center gap-2 banner-text">
          <span>⏰ Next Tech Harate — 25 May 2026 | </span>

          <a
            href="https://tally.so/r/xXa4E9"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold"
            style={{ color: "#ff4400ff" }}
          >
            Register Now →
          </a>
        </p>
      </div>

      {/* HERO SECTION */}
      <main
        className="relative overflow-hidden" style={{}}>

  {/* Back1 - Left side wallpaper */}
  <img
    src={back1}
    alt=""
    style={{
      position: "absolute",
      top: -20,
      left: 0,
      height: "110%",
      width: "70%",
      objectFit: "contain",
      objectPosition: "left center",
      opacity: 0.75,
      pointerEvents: "none",
      zIndex: 0,
      maskImage: "linear-gradient(to right, black 60%, transparent 100%)",
      WebkitMaskImage: "linear-gradient(to right, black 60%, transparent 100%)",
    }}
  />

  {/* Back2 - Right side bottom wallpaper */}
  <img
    src={back2}
    alt=""
    style={{
      position: "absolute",
      bottom: -60,
      right: -45,
      height: "100%",
      width: "25%",
      objectFit: "contain",
      objectPosition: "right bottom",
      opacity: 0.8,
      pointerEvents: "none",
      zIndex: 0,
      maskImage: "linear-gradient(to left, black 60%, transparent 100%)",
      WebkitMaskImage: "linear-gradient(to left, black 60%, transparent 100%)",
    }}
    />
        

        {/* Content */}
        <div className="max-w-7xl mx-auto px-5 py-12 lg:py-20 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            {/* Left Content */}
            <div className="space-y-6">
              
              {/* Badge */}
              <span className="inline-block px-4 py-2 rounded-full bg-[#1B3A6B] text-white font-bold text-base">
                MicroDegree Presents
              </span>

              {/* Heading */}
              <h1 className="text-6xl font-bold text-[#000092]">
                <i className="font-semibold">Tech.</i>

                <span className="ml-2 text-[#ff4700]">
                  ಹರಟೆ
                </span>
              </h1>

              {/* Description */}
              <p className="text-black text-base sm:text-lg leading-relaxed max-w-xl">
                Tech Harate is a Kannada-first tech community where
                Kannada IT professionals learn, build, grow, and unlock
                better opportunities.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                
                <button
            type="button"
            onClick={() =>
              window.open(
                "https://tally.so/r/xXa4E9",
                "_blank"
              )
            }
            className="bg-[#1D4ED8] hover:bg-[#1E3A8A] transition-all duration-300 text-white text-lg font-semibold px-10 py-4 rounded-3xl shadow-md hover:scale-105"
          >
            Register For Free
          </button>

                <a
                  href="#events"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("activate-upcoming-tab")
                    );
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#E05A2B] text-[#E05A2B] rounded-full font-bold hover:border-[#ff4700] hover:bg-white transition-all"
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

            {/* Right Slideshow */}
            <div className="w-full max-w-xl mx-auto">
              
              <div
                className="relative rounded-lg overflow-hidden bg-gradient-to-b from-[#eef3fb] to-[#dde7f8] h-64 sm:h-80 lg:h-96"
                onMouseEnter={() =>
                  clearInterval(intervalRef.current)
                }
                onMouseLeave={() => restart()}
              >
                {slides.map((s, i) => (
                  <div
                    key={i}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      i === current ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <img
                      src={s.img}
                      alt=""
                      className={`w-full h-full object-cover ${
                        i === current
                          ? "animate-slide-zoom"
                          : ""
                      }`}
                    />

                    {/* Caption Overlay */}
                    <div className="absolute left-0 right-0 bottom-0 p-4 bg-gradient-to-t from-black/60 via-black/30 to-transparent text-white">
                      
                      <div className="max-w-xs">
                        <div className="text-sm font-bold">
                          {s.kn}
                        </div>

                        <div className="text-sm opacity-90 mt-1">
                          {s.en}
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </main>
    </div>
  );
}