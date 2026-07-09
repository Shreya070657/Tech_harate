
import React from 'react';
import LazyImage from '../LazyImage';
import certImg from '../../assets/images/TechharateCertification.webp';

const Certificate = () => {
  return (
    <section className="py-6 sm:py-10 lg:py-16 px-4 overflow-hidden relative" style={{ backgroundColor: "#FAF3EC" }}>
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

      <div
        className="cert-section relative z-10"
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "3rem",
          padding: "3rem 2rem",
          maxWidth: "1240px",
          margin: "0 auto",
        }}
      >
        <style>{`
          @media (max-width: 768px) {
            .cert-section {
              flex-direction: column !important;
            }
          }
        `}</style>

        {/* Left column */}
        <div style={{ flex: "0.85 1 0" }}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#06164F] text-sm font-semibold mb-6 shadow-sm">
            <span>Certificate</span>
          </div>

          {/* Heading */}
          <h2 className="max-w-4xl text-[34px] sm:text-[52px] leading-[1.08] font-bold tracking-[-2px] text-[#06164F]">
            Tech.ಹರಟೆ{" "}
            <span className="text-[#D68A2E]">
              Participation Certificate
            </span>
          </h2>

          {/* Decorative Divider */}
          <div className="flex items-center gap-3 mt-8 mb-12">
            <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>
            <div className="w-3 h-3 rotate-45 border-2 border-[#D68A2E]"></div>
            <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>
          </div>

          <p style={{
            fontSize: "clamp(15px, 1.2vw, 17px)",
            color: "#28313d",
            lineHeight: 1.7,
            maxWidth: "420px",
            margin: "0 0 1.5rem"
          }}>
            Recognising community members who actively participate in Tech.ಹರಟೆ meetups, workshops, and learning sessions.
          </p>

          <a
            href="https://tally.so/r/xXa4E9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center bg-[#041B3F] hover:bg-[#1E3A8A] transition-all duration-300 text-white text-base sm:text-lg font-semibold px-6 sm:px-10 py-4 sm:py-5 rounded-full shadow-[0_15px_35px_rgba(29,78,216,0.20)] hover:scale-105 max-w-xs sm:max-w-none"
          >
            Join Our Community →
          </a>
        </div>

        {/* Right column */}
        <div style={{ flex: "1.15 1 0", display: "flex", justifyContent: "center" }}>
          <div
            style={{
              width: "100%",
              maxWidth: "720px",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
            }}
          >
            <LazyImage
              src={certImg}
              alt="Tech.ಹರಟೆ Participation Certificate"
              className="w-full h-auto rounded-[12px] shadow-[0_8px_25px_rgba(0,0,0,0.08)] select-none"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              style={{ WebkitTouchCallout: "none" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificate;
