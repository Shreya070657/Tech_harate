import React from "react";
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
      desc: "Join different sessions that cover modern technologies and help you understand how to apply them in real-world situations.",
    },
    {
      id: 2,
      icon: <FaRocket />,
      title: "Explore Cloud, DevOps & AI",
      desc: "Understand these technologies through sessions where experts break down concepts and share practical knowledge from real industry use cases.",
    },
    {
      id: 3,
      icon: <FaGraduationCap />,
      title: "Understand Your Career Path",
      desc: "Select from structured tracks that help you learn the right skills and grow confidently in Cloud and AI careers.",
    },
    {
      id: 4,
      icon: <FaUsers />,
      title: "Network with IT professionals",
      desc: "Connect with professionals in the tech industry, share insights, and grow a network that can help you in your career journey.",
    },
  ];

  return (
    <section className="py-14 sm:py-20 px-4 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-14 flex flex-col items-center text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#111827]">
            Why Attend?
          </h2>

          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-16 h-[2px] bg-orange-300"></div>
            <div className="w-3 h-3 rotate-45 border-2 border-orange-400"></div>
            <div className="w-16 h-[2px] bg-orange-300"></div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-4 max-w-7xl mx-auto">
          {features.map((item) => (
            <div
              key={item.id}
              className="h-[220px] sm:h-[240px] w-full group"
              style={{
                perspective:
                  typeof window !== "undefined" &&
                    window.innerWidth >= 1024
                    ? "1000px"
                    : "none",
              }}
            >
              <div
                className="relative w-full h-[220px] sm:h-[240px] transform-gpu transition-all duration-700 ease-in-out lg:group-hover:[transform:rotateY(180deg)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* FRONT */}
                <div
                  className="absolute inset-0 bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-orange-100 flex flex-col justify-center items-center text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(255,140,0,0.12)]"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                >
                  {/* Tiny Corner Accent */}
                  <div className="absolute top-4 right-4 w-10 h-10 border-t border-r border-orange-200 rounded-tr-2xl opacity-60"></div>

                  {/* Icon */}
                  <div
                    className={`text-4xl sm:text-5xl mb-5 transition-all duration-300 group-hover:scale-110 ${item.id === 1
                      ? "text-purple-700"
                      : item.id === 2
                        ? "text-orange-700"
                        : item.id === 3
                          ? "text-emerald-700"
                          : "text-sky-700"
                      }`}
                  >
                    {item.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-semibold text-[#111827] leading-snug max-w-[280px]">
                    {item.title}
                  </h3>
                </div>

                {/* BACK */}
                <div
                  className="absolute inset-0 bg-[#142C8E] text-white rounded-2xl p-6 flex items-center justify-center text-center shadow-2xl"
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                >
                  <p className="text-sm md:text-lg font-light tracking-wide leading-8 text-white/90">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Attend;