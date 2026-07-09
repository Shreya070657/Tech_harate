
import React, { useState } from "react";
import LazyImage from "../LazyImage";
import icon from '../../assets/images/channels4_profile.jpg'
import BlankImage from '../../assets/images/BlankImage.png'

function Youtube() {
  const videos = [
    {
      title: "Truth about IT salaries in ಬೆಂಗಳೂರು",
      url: "https://www.youtube.com/watch?v=ns7wDfE7m5I"
    },
    {
      title: "How to Become Top Software Engineer in 2026",
      url: "https://youtu.be/O-YgVf5u1CY?si=X5nFQk0ihu7ZBazY"
    },
    {
      title: "ಇದು ಗೊತ್ತಿದ್ರೆ Future Safe! | AI Layered Cake Explained",
      url: "https://youtu.be/5h41ywp7j08"
    }
  ];

  const getVideoId = (url) => {
    const match = url.match(/(?:v=|youtu\.be\/)([^&?/]+)/);
    return match ? match[1] : '';
  };

  const [hoveredCard, setHoveredCard] = useState(null);
  const [playingCard, setPlayingCard] = useState(null);

  return (
    <section className="py-6 sm:py-10 lg:py-16 px-4 relative overflow-hidden" style={{ backgroundColor: "#FAF3EC" }}>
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

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl text-[#06164F] font-bold text-center text-slate-900 mb-12">
          Checkout our <span className="text-[#D68A2E]">YouTube Channel</span> 
        </h2>

        {/* Channel Info Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 md:p-10 shadow-sm mb-12 flex flex-col md:flex-row items-center gap-8">

          {/* Left: Logo & Info */}
          <div className="flex items-center gap-6 flex-1">
            <LazyImage
              src={icon}
              alt="Tech Harate Channel"
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover flex-shrink-0 shadow-md"
            />
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                <span style={{ color: '#1B3A6B' }} className="font-bold">Tech.</span>
                <span style={{ color: '#E05A2B' }} className="font-bold">ಹರಟೆ</span>
                <span className="text-gray-999"> by MicroDegree</span>
              </h3>
              <p className="text-gray-800 text-sm md:text-base leading-relaxed">
                A community initiative where Kannada tech enthusiasts connect, learn, and grow together in emerging technologies.
              </p>
            </div>
          </div>

          {/* Right: Subscribe Button */}
          <div className="flex-shrink-0">
            <a
              href="https://youtube.com/@tech.harate"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-red-600 text-white rounded-full font-bold transition-all duration-300 hover:bg-red-700 hover:scale-105 hover:shadow-lg hover:shadow-red-600/50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2A31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.8 15.5V8.5l6.2 3.5-6.2 3.5z" />
              </svg>
              Subscribe
            </a>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => {
            const videoId = getVideoId(video.url);
            return (
            <div
              key={videoId}
              className="bg-white rounded-xl overflow-hidden transition-all duration-300"
              style={{
                boxShadow: hoveredCard === videoId
                  ? '0 0 0 2px rgba(224, 90, 43, 0.2), 0 8px 24px rgba(224, 90, 43, 0.15)'
                  : '0 2px 8px rgba(0,0,0,0.1)',
                transform: hoveredCard === videoId ? 'translateY(-5px)' : 'translateY(0)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={() => setHoveredCard(videoId)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Video Thumbnail Container */}
              <div
                className="relative w-full bg-gray-100 rounded-t-xl overflow-hidden group cursor-pointer"
              >
                {/* Aspect Ratio Container */}
                <div className="relative w-full pt-[56.25%]">

                  {/* Thumbnail or Iframe */}
                  {playingCard === videoId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                      className="absolute top-0 left-0 w-full h-full border-none"
                    />
                  ) : (
                    <div className="absolute inset-0">
                      <LazyImage
                        src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Play Button - Only show when not playing */}
                  {playingCard !== videoId && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlayingCard(videoId);
                      }}
                      className="absolute inset-0 flex items-center justify-center hover:bg-black/10 transition-colors duration-300"
                    >
                      <div
                        className={`bg-red-600 rounded-full p-4 transition-transform duration-300 ${hoveredCard === videoId ? "scale-125" : "scale-100"
                          }`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-6 h-6 fill-white ml-0.5"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </button>
                  )}

                  {/* Watch Pill */}
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/70 rounded-full text-white text-xs font-semibold hover:bg-black/90 transition-colors duration-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2A31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.8 15.5V8.5l6.2 3.5-6.2 3.5z" />
                    </svg>
                    Watch
                  </a>
                </div>
              </div>

              {/* Card Body with Title */}
              <div className="p-4">
                <h4 className="text-gray-700 font-semibold text-sm line-clamp-2 leading-tight">
                  {video.title}
                </h4>
              </div>
            </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Youtube;