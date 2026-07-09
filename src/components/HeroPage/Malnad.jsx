
import React from "react";
import LazyImage from "../LazyImage";
import a from "../../assets/images/coffee.webp";
import b from "../../assets/images/meal.jpg";
import kt from "../../assets/images/kt.jpg";

export default function Malnad() {
  return (
    <section className="w-full py-6 sm:py-10 lg:py-16 px-4 sm:px-6 lg:px-16 xl:px-24 relative overflow-hidden" style={{ backgroundColor: "#FAF3EC" }}>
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

      <div className="max-w-[1400px] mx-auto rounded-[32px] shadow-sm p-5 sm:p-8 lg:p-10 relative z-10">

        <div style={{ position: 'relative' }}>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">

            {/* LEFT IMAGE SECTION */}
            <div className="space-y-4">

              {/* TOP IMAGES */}
              <div className="grid grid-cols-2 gap-4">
                <LazyImage
                  src={a}
                  alt="Filter Coffee"
                  className="w-full h-[180px] sm:h-[220px] lg:h-[200px] object-cover rounded-2xl"
                />

                <LazyImage
                  src={b}
                  alt="Traditional Food"
                  className="w-full h-[180px] sm:h-[220px] lg:h-[200px] object-cover rounded-2xl"
                />
              </div>

              {/* BOTTOM IMAGE */}
              <LazyImage
                src={kt}
                alt="Community Dining"
                className="w-full h-[220px] sm:h-[260px] lg:h-[220px] object-cover rounded-2xl"
              />
            </div>

            {/* RIGHT CONTENT CARD */}
            <div className="bg-gray-900 text-white rounded-[32px] p-6 sm:p-8 lg:p-12 h-full flex items-center">
              <div className="w-full">

                {/* SMALL TITLE */}
                <p className="font-semibold text-orange-400 mb-3 tracking-wide" style={{ fontSize: "clamp(12px, 1.3vw, 18px)", fontFamily: "'Inter', sans-serif" }}>
                  Participate in Communities
                </p>

                {/* MAIN HEADING */}
                <h2 className="font-bold leading-tight mb-8" style={{ fontSize: "clamp(24px, 4vw, 48px)", fontFamily: "'Sora', sans-serif" }}>
                  Where Tech Meets Tradition
                </h2>

                {/* FEATURE LIST */}
                <div className="space-y-5" style={{ fontSize: "clamp(14px, 1.5vw, 20px)", fontFamily: "'Inter', sans-serif" }}>

                  <div className="flex items-start gap-3">
                    <span className="text-orange-400 text-lg">✨</span>
                    <p className="leading-relaxed">
                      Aroma of{" "}
                      <span className="font-bold text-orange-300">
                        ಮಲೆನಾಡು
                      </span>{" "}
                      Filter Coffee
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-orange-400 text-lg">✨</span>
                    <p className="leading-relaxed">
                      Authentic Uttara Kannada{" "}
                      <span className="font-bold text-orange-300">
                        ಜೋಳದ ರೊಟ್ಟಿ
                      </span>
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-orange-400 text-lg">✨</span>
                    <p className="leading-relaxed">
                      Traditional{" "}
                      <span className="font-bold text-orange-300">
                        ಕೇಸರಿ ಬಾತ್
                      </span>
                    </p>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}