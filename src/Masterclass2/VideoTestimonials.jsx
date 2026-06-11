import React, { useState, useRef, useEffect } from "react";
import Testimonial1 from "./Image/Testimonial1.mp4";
import Testimonial2 from "./Image/Testimonial2.mp4";
import Testimonial3 from "./Image/Testimonial3.mp4";
import Testimonial4 from "./Image/Testimonial4.mp4";
import Watermark from "./Image/Back1.png";

function VideoTestimonials({ showCTA = false }) {
  const videoRefs = {
    video1: useRef(null),
    video2: useRef(null),
    video3: useRef(null),
    video4: useRef(null),
  };

  const videos = [
    { id: "video1", src: Testimonial3 },
    { id: "video2", src: Testimonial1 },
    { id: "video3", src: Testimonial2 },
    { id: "video4", src: Testimonial4 },

  ];

  const [hoveredCard, setHoveredCard] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [currentMobileIndex, setCurrentMobileIndex] = useState(0);

  // Modal State
  const [modalVideo, setModalVideo] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const modalVideoRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const openModal = (videoId) => {
    const video = videos.find((v) => v.id === videoId);
    if (video) {
      setModalVideo(video);
      setCurrentTime(0);
      setDuration(0);
    }
  };

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return "00:00";
    const m = Math.floor(timeInSeconds / 60).toString().padStart(2, "0");
    const s = Math.floor(timeInSeconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleTimeUpdate = () => {
    if (modalVideoRef.current) {
      setCurrentTime(modalVideoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (modalVideoRef.current) {
      setDuration(modalVideoRef.current.duration);
    }
  };

  const handleMobilePrev = () => {
    setCurrentMobileIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  const handleMobileNext = () => {
    setCurrentMobileIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  // -- Unified container for both desktop & mobile --
  return (
    <section className="py-10 sm:py-14 lg:py-16 px-4 overflow-hidden relative" style={{ backgroundColor: "#FAF3EC" }}>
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

      <div className="mx-auto relative z-10" style={{ maxWidth: 1250 }}>
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Title */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              position: "relative",
              zIndex: 2,
              width: "100%",
              padding: "0 12px",
            }}
          >
            {/* Badge */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1.2px solid #E8D2A8",
                borderRadius: 999,
                padding: "10px 24px",
                fontSize: "clamp(16px, 1.2vw, 14px)",
                fontWeight: 700,
                color: "#06164F",
                marginBottom: 24,
                background: "#F8EEDC",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Testimonials
            </span>

            {/* Heading */}
            <h2
              style={{
                margin: 0,
                lineHeight: 1.15,
                fontSize: "clamp(28px, 7vw, 62px)",
                fontWeight: 650,
                letterSpacing: "-1.5px",
                fontFamily: "'Sora', sans-serif",
                textAlign: "center",
                maxWidth: "1200px",
              }}
            >
              <span style={{ color: "#06164F" }}>Tech.</span>{" "}

              <span
                style={{
                  color: "#D68A2E",
                }}
              >
                ಹರಟೆ
              </span>{" "}

              <span
                style={{
                  color: "#06164F",
                }}
              >
                ಭಾಗವಹಿಸಿದವರ ಮಾತು
              </span>
            </h2>
          </div>
          {/* Cards area */}
          <div style={{ width: "100%", maxWidth: 1250, marginTop: 40 }}>
            {!isMobile ? (
              <div className="flex justify-center items-stretch" style={{ gap: 40 }}>
                {videos.map((video) => {
                  return (
                    <div
                      key={video.id}
                      onMouseEnter={() => setHoveredCard(video.id)}
                      onMouseLeave={() => setHoveredCard(null)}
                      onClick={() => openModal(video.id)}
                      className="transition-all duration-300"
                      style={{
                        width: "clamp(180px, 20vw, 300px)",
                        borderRadius: 14,
                        overflow: "hidden",
                        cursor: "pointer",
                        boxShadow: "0 6px 16px rgba(105, 99, 99, 0.76)",
                        transform: hoveredCard === video.id ? "scale(1.03)" : "scale(1)",
                      }}
                    >
                      <div style={{ aspectRatio: "9/16", background: "#e1b89d" }}>
                        <video ref={videoRefs[video.id]} src={video.src} className="w-100% h-98% object-cover" />
                      </div>

                      {/* <div style={{ padding: 10, background: "linear-gradient(180deg, rgba(0,0,0,0.0), rgba(0,0,0,0.45))" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                            <div>
                              <div style={{ color: "#fff", fontSize: 12, fontWeight: 500 }}>{video.name}</div>
                              <div style={{ color: "#fb923c", fontSize: 11 }}>{video.role}</div>
                            </div>
                            <div style={{ background: "rgba(0,0,0,0.7)", color: "#fff", padding: "4px 6px", borderRadius: 999, fontSize: 11 }}>{video.duration}</div>
                          </div>
                          <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 12, marginTop: 6, whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden" }}>{video.quote}</div>
                        </div> */}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div
                className="w-full flex items-center justify-center"
                style={{
                  gap: 8,
                  padding: "0 4px",
                }}
              >
                {/* Left Button */}
                <button
                  onClick={handleMobilePrev}
                  className="flex items-center justify-center bg-white rounded-full shadow-sm"
                  style={{
                    width: 34,
                    height: 34,
                    flexShrink: 0,
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                {/* Card */}
                <div
                  style={{
                    width: "78vw",
                    maxWidth: 320,
                    borderRadius: 22,
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                    background: "#fff",
                    flexShrink: 0,
                  }}
                  onClick={() => openModal(videos[currentMobileIndex].id)}
                >
                  <div
                    style={{
                      aspectRatio: "9/16",
                    }}
                  >
                    <video
                      ref={videoRefs[videos[currentMobileIndex].id]}
                      src={videos[currentMobileIndex].src}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Right Button */}
                <button
                  onClick={handleMobileNext}
                  className="flex items-center justify-center bg-white rounded-full shadow-sm"
                  style={{
                    width: 34,
                    height: 34,
                    flexShrink: 0,
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {/* Optional CTA */}
          {/* {showCTA && (
              <div style={{ marginTop: 14 }}>
                <button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-5 py-2 shadow-sm" style={{ fontWeight: 600 }}>
                  Register Now
                </button>
              </div>
            )} */}
        </div>
      </div>

      {/* Video Modal Popup */}
      {modalVideo && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 backdrop-blur-sm"
          style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
          onClick={() => setModalVideo(null)}
        >
          <div
            className="relative flex flex-col"
            style={{
              width: "100%",
              maxWidth: "300px",
              aspectRatio: "9/16",
              borderRadius: "24px",
              overflow: "hidden",
              backgroundColor: "#000",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
            }}
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            {/* Top bar with timestamp & Close button */}
            <div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center p-4 bg-gradient-to-b from-black/80 to-transparent">
              <div className="text-white text-sm font-medium tracking-wide">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
              <button
                onClick={() => setModalVideo(null)}
                className="text-white bg-black/40 hover:bg-black/70 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {/* Video Player */}
            <video
              ref={modalVideoRef}
              src={modalVideo.src}
              className="w-full h-full object-cover"
              autoPlay
              controls={false}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              playsInline
              loop
            />

            {/* Bottom Caption Pill */}
            <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center px-4">
              <div
                className="bg-black/80 text-white text-sm px-5 py-2.5 rounded-full backdrop-blur-md shadow-lg"
                style={{ maxWidth: "90%", textAlign: "center", fontWeight: 500 }}
              >
                {/* {modalVideo.caption || "ನನ್ನ ಅನುಭವ ತುಂಬಾ ಅದ್ಭುತವಾಗಿತ್ತು"} */}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default VideoTestimonials;