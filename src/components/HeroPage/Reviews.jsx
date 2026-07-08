
import React, { useState, useEffect, useRef } from "react";
import ReviewImage from "../../assets/images/ReviewImage.webp";
import ReviewBackMob from "../../assets/images/Review_Back_Mob.webp";

const reviews = [
  {
    name: "Lokesh",
    title: "DevOps Engineer",
    rating: 5,
    description:
      "Excellent and very informative masterclass. The Cloud, DevOps, and Generative AI sessions gave me clear career direction. I’d love to see a small hands-on project next time.",
  },
  {
    name: "Charan",
    title: "Cloud Architect",
    rating: 5,
    description:
      "Excellent and very useful session. The Generative AI and career guidance gave me clear direction on Cloud & AI. I’d love more hands-on and deeper topics like RAG and LLM.",
  },
  {
    name: "Thanushree",
    title: "Software Engineer",
    rating: 5,
    description:
      "Really enjoyed the masterclass. Cloud, DevOps, and Gen AI sessions gave me great career clarity. Learning in Kannada made it very easy to understand.",
  },
  {
    name: "Bhavani Mahanthesh",
    title: "AI Engineer",
    rating: 5,
    description:
      "Simple, clear, and very helpful. The Cloud & Gen AI sessions gave me better clarity on career paths. Looking forward to advanced topics next time.",
  },
  {
    name: "Darshan",
    title: "Cloud Engineer",
    rating: 5,
    description:
      "Very valuable session. The Generative AI part was explained clearly and easy to follow. I’d love deeper real-world Gen AI tools next time.",
  },
  {
    name: "Divya Nair",
    title: "Full Stack Developer",
    rating: 5,
    description:
      "Cloud & DevOps session was simple and practical. Learning in Kannada made it comfortable. I’d like to see Agentic AI topics and more interaction next time.",
  },
];

const Reviews = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  useEffect(() => {
    const calc = () => {
      if (window.innerWidth < 640) setSlidesToShow(1);
      else if (window.innerWidth < 1024) setSlidesToShow(2);
      else setSlidesToShow(3);
    };

    calc();
    window.addEventListener("resize", calc);

    return () => window.removeEventListener("resize", calc);
  }, []);

  const maxIdx = Math.max(0, reviews.length - slidesToShow);

  useEffect(() => {
    setCurrentIdx((prev) =>
      Math.min(prev, Math.max(0, reviews.length - slidesToShow))
    );
  }, [slidesToShow]);

  const goNext = () => {
    setCurrentIdx((prev) => (prev >= maxIdx ? 0 : prev + 1));
  };

  const goPrev = () => {
    setCurrentIdx((prev) => (prev <= 0 ? maxIdx : prev - 1));
  };

  // SWIPE
  const startX = useRef(0);
  const deltaX = useRef(0);
  const isDragging = useRef(false);

  const handlePointerDown = (e) => {
    isDragging.current = true;
    startX.current = e.touches
      ? e.touches[0].clientX
      : e.clientX;
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;

    const x = e.touches
      ? e.touches[0].clientX
      : e.clientX;

    deltaX.current = x - startX.current;
  };

  const handlePointerUp = () => {
    if (!isDragging.current) return;

    isDragging.current = false;

    if (Math.abs(deltaX.current) > 50) {
      if (deltaX.current < 0) goNext();
      else goPrev();
    }

    deltaX.current = 0;
  };

  return (
    <>
      <style>{`
        .review-card {
          transition: all 0.3s ease;
        }

        .review-card:hover {
            transform: translateY(-6px);
            box-shadow:
              0 14px 35px rgba(255, 115, 0, 0.18),
              0 6px 18px rgba(255, 140, 0, 0.12);
            border: 1px solid rgba(255, 140, 0, 0.15);
          }

        /* Top and bottom white fades that sit above the background image
           but below the content */
        .reviews-section {
          position: relative;
        }

        .reviews-section::before,
        .reviews-section::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          height: 120px;
          pointer-events: none;
          z-index: 2;
        }

        /* top: white -> transparent */
        .reviews-section::before {
          top: 0;
          background: linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0) 100%);
        }

        /* bottom: transparent -> white */
        .reviews-section::after {
          bottom: 0;
          background: linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 100%);
        }

        /* Mobile: height reduced so it doesn't fade too much */
        @media (max-width: 639px) {
          .reviews-section::before,
          .reviews-section::after {
            height: 75px;
          }
        }

        /* ensure content sits above the fades */
        .reviews-inner {
          position: relative;
          z-index: 10;
        }


      `}</style>

      <section
        className="w-95% pt-[180px] pb-10 sm:py-16 lg:py-26 px-5 bg-white overflow-hidden reviews-section"
        style={{
          backgroundImage: slidesToShow === 1
            ? `linear-gradient(rgba(255,248,238,0.48), rgba(255,248,238,0.48)), url(${ReviewBackMob})`
            : `linear-gradient(rgba(255,255,255,0.55), rgba(255,255,255,0.55)), url(${ReviewImage})`,
          backgroundSize: slidesToShow === 1 ? "cover" : "110% 100%",
          backgroundPosition: slidesToShow === 1 ? "top center" : "top 125% left 95%",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-6xl mx-auto reviews-inner">

          {/* HEADING */}
          <div className="text-center mb-6 sm:mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-[#06164F] mb-4">
              What Our < span className="text-[#D68A2E]">Participants Say</span>
            </h2>

            <p className="text-lg text-gray-500">
              Hear from participants who transformed their careers
            </p>
          </div>

          {/* SLIDER */}
          <div className="relative flex items-center justify-center">

            {/* LEFT BUTTON */}
            <button
              onClick={goPrev}
              className="absolute left-[-10px] md:left-[-22px] z-20 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-105 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 text-[#0f172a]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* CARDS WRAPPER */}
            <div
              className="w-full overflow-hidden py-6"
              onTouchStart={handlePointerDown}
              onTouchMove={handlePointerMove}
              onTouchEnd={handlePointerUp}
              onMouseDown={handlePointerDown}
              onMouseMove={handlePointerMove}
              onMouseUp={handlePointerUp}
              onMouseLeave={handlePointerUp}
            >
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${currentIdx * (100 / slidesToShow)
                    }%)`,
                }}
              >
                {reviews.map((review, idx) => (
                  <div
                    key={idx}
                    className="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0 px-8 sm:px-4 flex"
                  >
                    {/* CARD */}
                    <div className="bg-white rounded-[28px] shadow-[0_8px_30px_rgba(0,0,0,0.05)] p-6 w-full max-w-[320px] mx-auto flex flex-col review-card">

                      {/* TOP */}
                      <div>
                        {/* NAME */}
                        <h3 className="text-3xl font-bold text-[#0f172a] text-center mb-3">
                          {review.name}
                        </h3>

                        {/* ROLE */}
                        <p className="text-gray-500 text-lg text-center font-medium mb-3">
                          {review.title}
                        </p>

                        {/* STARS */}
                        <div className="flex justify-center gap-1 mb-4">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className="w-6 h-6 text-yellow-400"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>

                        {/* BLUE LINE */}
                        <div className="w-20 h-[4px] bg-blue-500 rounded-full mx-auto mb-3"></div>
                      </div>

                      {/* REVIEW */}
                      <div className="flex-1 flex items-start justify-center">
                        <p className="text-[16px] leading-6 text-gray-600 text-center max-w-[280px]">
                          {review.description.trim()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT BUTTON */}
            <button
              onClick={goNext}
              className="absolute right-[-10px] md:right-[-22px] z-20 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-105 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 text-[#0f172a]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          {/* DOTS */}
          <div className="flex justify-center gap-3 mt-10">
            {Array.from({
              length: Math.max(
                1,
                reviews.length - slidesToShow + 1
              ),
            }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIdx(idx)}
                className={`transition-all rounded-full ${idx === currentIdx
                  ? "bg-blue-500 w-7 h-3"
                  : "bg-gray-300 w-3 h-3"
                  }`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Reviews;