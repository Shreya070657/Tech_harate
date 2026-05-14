import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";

import aa from "./Image/n1.webp";
import bb from "./Image/n2.webp";
import cc from "./Image/n3.webp";
import dd from "./Image/n4.webp";
import a from "./Image/1.webp";
import b from "./Image/2.webp";
import d from "./Image/4.webp";
import e from "./Image/5.webp";

// 👉 Background image (desktop only)
import bgImage from "./Image/Webpage-BG-.jpg.jpeg";

const images = [aa, bb, cc, dd, a, b, d, e];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // 🎉 CONFETTI BURST
    const count = 200;
    const defaults = { origin: { y: 0.7 } };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25 });
    fire(0.1, { spread: 120, startVelocity: 45 });

    // 🎞 Slider
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-6 px-4">
      <div className="max-w-7xl mx-auto">

        {/* 🔥 BACKGROUND ONLY ON DESKTOP */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg bg-white lg:bg-transparent">
          
          {/* Desktop Background Image */}
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>

          {/* CONTENT */}
          <div className="relative p-8">
            <div className="flex flex-col lg:flex-row items-start gap-12">
              
              {/* LEFT */}
              <div className="flex-1 text-center lg:text-left">
                <span className="inline-block px-4 py-1 mb-6 text-sm font-medium bg-indigo-100 rounded-full">
                  MicroDegree Presents
                </span>

                <h1 className="text-5xl font-semibold text-[#000092] italic">
                  Tech.
                  <span
                    style={{
                      fontFamily: "Anek Kannada",
                      fontWeight: "600",
                      fontSize: "3.3rem",
                      color: "#ff4700",
                      fontStyle: "italic",
                    }}
                  >
                    ಹರಟೆ
                  </span>
                </h1>

                {/* MOBILE IMAGE */}
                <div className="lg:hidden mt-6 -mx-8">
                  <div className="relative w-full h-[260px] overflow-hidden rounded-xl">
                    {images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt="Technology"
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                          index === currentIndex
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-105"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-gray-700 text-lg max-w-lg mx-auto lg:mx-0">
                  Tech Harate is a Kannada-first tech community where Kannada IT professionals learn, build, grow, and unlock better opportunities.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a
                    href="https://tally.so/r/xXa4E9"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition w-full sm:w-auto">
                      Register For Free
                    </button>
                  </a>

                  <button
                    onClick={() =>
                      document
                        .getElementById("agenda")
                        .scrollIntoView({ behavior: "smooth" })
                    }
                    className="px-8 py-3 bg-white border border-gray-300 rounded-xl font-medium hover:bg-gray-100 transition"
                  >
                    Upcoming Events
                  </button>
                </div>
              </div>

              {/* DESKTOP IMAGE */}
              <div className="hidden lg:flex flex-1 justify-center">
                <div className="relative w-full max-w-xl h-[340px] overflow-hidden rounded-xl">
                  {images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt="Technology"
                      className={`absolute inset-0 w-full h-full object-fill transition-all duration-500 ${
                        index === currentIndex
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-105"
                      }`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;