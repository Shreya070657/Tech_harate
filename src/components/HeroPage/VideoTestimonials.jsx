
import { useState, useRef, useEffect } from "react";
import Testimonial1 from "../../assets/images/Testimonial1.mp4";
import Testimonial2 from "../../assets/images/Testimonial2.mp4";
import Testimonial3 from "../../assets/images/Testimonial3.mp4";
import Testimonial4 from "../../assets/images/Testimonial4.mp4";
import LazyVideo from "../LazyVideo";

const VIDEOS_DATA = [
  { id: "video1", src: Testimonial3 },
  { id: "video2", src: Testimonial1 },
  { id: "video3", src: Testimonial2 },
  { id: "video4", src: Testimonial4 },
];

const VideoCard = ({ video, isMobile, isActive, activeVideoId, setActiveVideoId, manualPlayId, setManualPlayId }) => {
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const isPlaying = activeVideoId === video.id;
  const isManualPlay = manualPlayId === video.id;

  useEffect(() => {
    if (!isPlaying) {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (isPlaying) {
      vid.play().catch(e => console.log("Play failed", e));
    } else {
      vid.pause();
    }
  }, [isPlaying]);

  const handleMouseEnter = () => {
    if (isMobile) return;
    setIsHovered(true);
    if (!manualPlayId) {
      setActiveVideoId(video.id);
      setIsMuted(true);
      if (videoRef.current && !isPlaying) {
        videoRef.current.currentTime = 0;
      }
    }
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    setIsHovered(false);
    if (!isManualPlay) {
      if (activeVideoId === video.id) {
        setActiveVideoId(null);
      }
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
      }
      setIsMuted(true);
      setProgress(0);
    }
  };

  const handlePlayToggle = (e) => {
    if (e) e.stopPropagation();
    if (isMobile) {
      if (isPlaying) {
        setActiveVideoId(null);
        setManualPlayId(null);
        setIsMuted(true);
        setProgress(0);
      } else {
        setActiveVideoId(video.id);
        setManualPlayId(video.id);
        setIsMuted(false);
      }
    } else {
      if (!isManualPlay) {
        setActiveVideoId(video.id);
        setManualPlayId(video.id);
        setIsMuted(false);
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
        }
      }
    }
  };

  const handleClose = (e) => {
    if (e) e.stopPropagation();
    if (activeVideoId === video.id) {
      setActiveVideoId(null);
      setManualPlayId(null);
    }
    setIsMuted(true);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    }
  };

  const handleEnded = () => {
    if (!isMobile) {
      if (videoRef.current) videoRef.current.currentTime = 0;
    }
    if (activeVideoId === video.id) {
      setActiveVideoId(null);
      setManualPlayId(null);
    }
    setProgress(0);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-[16px] overflow-hidden flex-shrink-0 transition-all duration-500 ease-out select-none ${isMobile ? 'snap-center' : 'snap-start'}`}
      style={{
        width: isMobile ? "70vw" : "clamp(180px, 20vw, 260px)",
        aspectRatio: "9/16",
        backgroundColor: "#1a1a1a",
        boxShadow: !isMobile && (isHovered || isManualPlay) ? "0 18px 36px rgba(10, 38, 82,0.35)" : isMobile && isActive ? "0 12px 24px rgba(0,0,0,0.2)" : "0 8px 24px rgba(0,0,0,0.08)",
        transform: !isMobile && (isHovered || isManualPlay) ? "scale(1.04)" : isMobile ? (isActive ? "scale(1)" : "scale(0.92)") : "scale(1)",
        opacity: isMobile && !isActive ? 0.6 : 1,
        zIndex: !isMobile && (isHovered || isManualPlay) ? 10 : isMobile && isActive ? 10 : 1,
        border: !isMobile && (isHovered || isManualPlay) ? "1px solid rgb(10, 38, 82)" : "1px solid transparent",
      }}
    >
      <LazyVideo
        ref={videoRef}
        src={video.src}
        className="w-full h-full object-cover"
        muted={isMuted}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        playsInline
        preload="metadata"
      />

      {/* UI Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 flex flex-col justify-end p-5 pointer-events-none transition-opacity duration-300">

        {/* Close Button */}
        {isManualPlay && (
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-50 flex items-center justify-center w-8 h-8 rounded-full bg-black/60 hover:bg-[#0a2652] text-white border border-white/20 transition-colors pointer-events-auto shadow-lg"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        )}

        {/* Play / Pause Area */}
        <div className={`absolute inset-0 ${isMobile ? 'pointer-events-auto' : 'pointer-events-none'}`} onClick={isMobile ? handlePlayToggle : undefined}>
          <div className="w-full h-full flex items-center justify-center">

            {/* 1. NOT PLAYING */}
            {!isPlaying && (
              <div
                className="pointer-events-auto flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md w-16 h-16 border border-white/20 shadow-lg cursor-pointer hover:scale-110 transition-transform"
                onClick={!isMobile ? handlePlayToggle : undefined}
              >
                <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </div>
            )}

            {/* 2. PLAYING, HOVERED, MUTED (Desktop Only) */}
            {isPlaying && isHovered && !isManualPlay && !isMobile && (
              <div
                className="pointer-events-auto flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md w-16 h-16 border border-white/20 opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                onClick={handlePlayToggle}
              >
                <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </div>
            )}

            {/* 4. PLAYING (Mobile Only) */}
            {isPlaying && isMobile && (
              <div className="flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md w-16 h-16 border border-white/20 opacity-0 active:opacity-100 transition-opacity">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
              </div>
            )}
          </div>
        </div>

        <div className={`relative z-10 w-full pointer-events-auto text-left transition-colors duration-300 ${(!isMobile && (isHovered || isManualPlay)) ? 'bg-[rgba(26,86,219,0.08)] p-3 -mx-3 rounded-lg border-l-2 border-[#1a56db]' : 'p-3 -mx-3 border-l-2 border-transparent'}`}>
          <h3 className="text-white font-bold text-lg leading-tight tracking-wide">{video.name}</h3>
          <p className="text-orange-400 text-sm font-medium mt-0.5">{video.role}</p>
        </div>
      </div>

      {/* Progress Bar */}
      {isPlaying && (
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/20 z-20">
          <div
            className="h-full bg-orange-500 transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  )
}

function VideoTestimonials() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [manualPlayId, setManualPlayId] = useState(null);

  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleScroll = () => {
    if (!carouselRef.current || !isMobile) return;
    const scrollLeft = carouselRef.current.scrollLeft;
    const child = carouselRef.current.children[0];
    if (child) {
      const itemWidth = child.offsetWidth + 16;
      const index = Math.round(scrollLeft / itemWidth);
      const newIndex = Math.min(Math.max(index, 0), VIDEOS_DATA.length - 1);
      if (activeIndex !== newIndex) {
        setActiveIndex(newIndex);
      }
    }
  };

  const scrollTo = (index) => {
    if (!carouselRef.current) return;
    const child = carouselRef.current.children[0];
    if (child) {
      const itemWidth = child.offsetWidth + 16;
      carouselRef.current.scrollTo({
        left: index * itemWidth,
        behavior: 'smooth'
      });
      setActiveIndex(index);
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 overflow-hidden relative" style={{ backgroundColor: "#FAF3EC" }}>
      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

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

      <div className="mx-auto relative z-10 max-w-7xl px-4">
        <div className="flex flex-col items-center text-center mb-10 md:mb-14">
          <span className="inline-flex items-center justify-center border border-[#E8D2A8] rounded-full px-6 py-2.5 text-sm md:text-base font-bold text-[#06164F] mb-6 bg-[#F8EEDC] font-inter">
            Testimonials
          </span>
          <h2 className="m-0 leading-tight text-[clamp(28px,4.5vw,56px)] font-bold tracking-tight font-sora">
            <span className="text-[#06164F]">Tech.</span>{" "}
            <span className="text-[#D68A2E]">ಹರಟೆ</span>{" "}
            <span className="text-[#06164F]">ಭಾಗವಹಿಸಿದವರ ಮಾತು</span>
          </h2>
        </div>

        {/* Video Cards Area */}
        {!isMobile ? (
          <div className="flex justify-center items-center gap-6 lg:gap-8 px-4">
            {VIDEOS_DATA.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                isMobile={false}
                activeVideoId={activeVideoId}
                setActiveVideoId={setActiveVideoId}
                manualPlayId={manualPlayId}
                setManualPlayId={setManualPlayId}
              />
            ))}
          </div>
        ) : (
          <div className="w-full">
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar scroll-smooth"
              style={{
                gap: "16px",
                paddingLeft: "15vw",
                paddingRight: "15vw",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {VIDEOS_DATA.map((video, idx) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  isMobile={true}
                  isActive={activeIndex === idx}
                  activeVideoId={activeVideoId}
                  setActiveVideoId={setActiveVideoId}
                  manualPlayId={manualPlayId}
                  setManualPlayId={setManualPlayId}
                />
              ))}
            </div>

            {/* Mobile Indicators */}
            <div className="flex justify-center items-center gap-2 mt-8">
              {VIDEOS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollTo(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${activeIndex === idx ? "w-8 bg-orange-500" : "w-2 bg-[#D68A2E]/30"}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default VideoTestimonials;