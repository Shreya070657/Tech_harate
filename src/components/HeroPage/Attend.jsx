import React from "react";
import LazyImage from "../LazyImage";
import attend from "../../assets/images/attend1.webp";

import {
  FaPodcast,
  FaRocket,
  FaGraduationCap,
  FaUsers,
} from "react-icons/fa";

const Attend = () => {
  const features = [
    {
      id: 1,
      icon: <FaPodcast />,
      title: "Learn from Top Industry Experts",
      desc: "Join expert-led sessions that simplify modern technologies with practical real-world insights.",
    },
    {
      id: 2,
      icon: <FaRocket />,
      title: "Explore Cloud, DevOps & AI",
      desc: "Understand emerging industry technologies through practical demonstrations and live workflows.",
    },
    {
      id: 3,
      icon: <FaGraduationCap />,
      title: "Understand Your Career Path",
      desc: "Choose structured learning tracks designed for growth in Cloud, AI, and DevOps careers.",
    },
    {
      id: 4,
      icon: <FaUsers />,
      title: "Network with IT Professionals",
      desc: "Connect with developers, engineers, and founders from Karnataka's growing tech community.",
    },
  ];

  return (
    <section id="attend" className="relative w-full py-12 sm:py-16 lg:py-24 px-5 overflow-hidden bg-[#FAF7F2]">

      {/* Top fade */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '80px',
        background: 'linear-gradient(to bottom, #ffffff, transparent)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '80px',
        background: 'linear-gradient(to top, #ffffff, transparent)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />

      {/* Right Side Sticker */}
      <LazyImage
        src={attend}
        alt="heritage"
        className="
          absolute
          right-[-90px]
          top-1/2
          -translate-y-1/2
          w-[550px]
          sm:w-[850px]
          lg:w-[1100px]
          opacity-[0.4]
          pointer-events-none
          select-none
        "
        style={{
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0), rgba(0,0,0,1) 50%)',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0), rgba(0,0,0,1) 50%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#06164F] font-semibold mb-6 shadow-sm" style={{ fontSize: "clamp(12px, 1.2vw, 14px)", fontFamily: "'Sora', sans-serif" }}>
          <span>Why Attend?</span>
        </div>

        {/* Heading */}
        <h2 className="max-w-4xl leading-[1.02] font-bold tracking-[-2px] text-[#06164F]" style={{ fontSize: "clamp(28px, 4.5vw, 52px)", fontFamily: "'Sora', sans-serif" }}>
          Learn, connect and{" "}
          <span className="text-[#D68A2E]">
            grow together
          </span>
        </h2>

        {/* Divider */}
        <div className="flex items-center gap-3 mt-8 mb-12">

          <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>

          <div className="w-3 h-3 rotate-45 border-2 border-[#D68A2E]"></div>

          <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>

        </div>

        {/* Cards */}
        <div className="flex justify-start">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[860px]">

            {features.map((item) => (

              <div
                key={item.id}
                className="group relative bg-white/95 backdrop-blur-sm rounded-[28px] p-8 border border-transparent shadow-[0_15px_35px_rgba(15,23,42,0.08)] hover:-translate-y-3 hover:border-[#D68A2E]/20 hover:shadow-[0_25px_65px_rgba(15,23,42,0.14)] transition-all duration-500 overflow-hidden min-h-[300px]"
              >

                {/* Glow */}
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-br from-[#D68A2E]/20 to-transparent opacity-90 blur-2xl pointer-events-none"></div>

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-3xl flex items-center justify-center text-2xl mb-6 transition-all duration-300 group-hover:scale-110 ${item.id === 1
                    ? "bg-[#EEF2FF] text-[#06164F]"
                    : item.id === 2
                      ? "bg-[#FFF4E8] text-[#D68A2E]"
                      : item.id === 3
                        ? "bg-[#ECFDF3] text-[#059669]"
                        : "bg-[#EFF6FF] text-[#2563EB]"
                    }`}
                >
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="font-bold text-[#111827] leading-snug mb-4" style={{ fontSize: "clamp(16px, 2vw, 20px)", fontFamily: "'Sora', sans-serif" }}>
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[#64748B] leading-7" style={{ fontSize: "clamp(13px, 1.5vw, 14px)", fontFamily: "'Inter', sans-serif" }}>
                  {item.desc}
                </p>

                {/* Corner Accent */}
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#D68A2E]/10 to-transparent rounded-tl-full"></div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default Attend;