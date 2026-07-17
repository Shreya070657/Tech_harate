
import { useEffect, useMemo, useRef, useState } from "react";
import Slider from "react-slick";
import LazyImage from "../LazyImage";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import a from "../../assets/images/11.jpeg";
import c from "../../assets/images/33.webp";
import e from "../../assets/images/55.webp";
import f from "../../assets/images/66.webp";
import g from "../../assets/images/77.webp";
import I from "../../assets/images/41.webp";
import J from "../../assets/images/42.webp";
import K from "../../assets/images/43.webp";
import L from "../../assets/images/44.webp";
import M from "../../assets/images/45.webp";
import N from "../../assets/images/apr1.webp";
import O from "../../assets/images/apr2.webp";
import P from "../../assets/images/apr3.webp";
import Q from "../../assets/images/apr4.webp";
import R from "../../assets/images/apr5.webp";
import S from "../../assets/images/apr6.webp";

function PrevArrow({ className, style, onClick }) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClick?.(event);
      }}
      aria-label="Previous highlight"
    />
  );
}

function NextArrow({ className, style, onClick }) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClick?.(event);
      }}
      aria-label="Next highlight"
    />
  );
}

function Highlights() {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [previewImage, setPreviewImage] = useState(null);
  const [isInView, setIsInView] = useState(false);

  const settings = useMemo(
    () => ({
      dots: true,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 0,
      speed: 14000,
      cssEase: "linear",
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      centerMode: true,
      centerPadding: "0px",
      pauseOnHover: false,
      swipe: true,
      touchMove: true,
      // Continuous autoplay keeps slick "animating" for 14s; without this,
      // arrow/dot/swipe handlers are ignored until the animation finishes.
      waitForAnimate: false,
      prevArrow: <PrevArrow />,
      nextArrow: <NextArrow />,
      beforeChange: (_, next) => setCurrentSlide(next),
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 2,
            centerMode: false,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            centerMode: false,
          },
        },
      ],
    }),
    []
  );

  // FIXED: unique IDs (important!)
  const photoData = [
    { id: 1, url: a },
    { id: 2, url: c },
    { id: 3, url: e },
    { id: 4, url: f },
    { id: 5, url: g },
    { id: 6, url: I },
    { id: 7, url: J },
    { id: 8, url: K },
    { id: 9, url: L },
    { id: 10, url: M },
    { id: 11, url: N },
    { id: 12, url: O },
    { id: 13, url: P },
    { id: 14, url: Q },
    { id: 15, url: R },
    { id: 16, url: S },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        sliderRef.current?.slickPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        sliderRef.current?.slickNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isInView]);

  const handleImageClick = (url) => {
    if (window.innerWidth >= 1024) {
      setPreviewImage(url);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="photo-section py-6 sm:py-10 lg:py-16 relative overflow-hidden"
      style={{ backgroundColor: "#FAF3EC" }}
    >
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

      <style>{`
        .photo-section {
          width: 100%;
          margin: 0 auto;
        }

        .photo-slider {
          width: 85%;
          margin: auto;
        }

        .photo-card {
          position: relative;
          width: 90%;
          margin: 0 auto;
          overflow: hidden;
          border-radius: 16px;
          background: #000;
          transition: transform 0.3s ease;
          aspect-ratio: 16 / 9;
        }

        .photo-card:hover {
          transform: scale(1.03);
        }

        .slick-slide {
          padding: 12px;
        }

        .photo-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 16px;
        }

        .slick-prev,
        .slick-next {
          z-index: 5;
          width: 40px;
          height: 40px;
          pointer-events: auto;
        }

        .slick-prev:before,
        .slick-next:before {
          color: #000;
          font-size: 28px;
          opacity: 1;
        }

        .slick-prev:focus-visible,
        .slick-next:focus-visible {
          outline: 2px solid #06164F;
          outline-offset: 2px;
        }

        .slick-dots li button:before {
          color: #555;
        }

        .slick-dots li.slick-active button:before {
          color: #000;
        }
      `}</style>

      <div className="photo-slider relative z-10">
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-10 mt-10 text-center">
          Event Highlights
        </h2>

        <Slider ref={sliderRef} {...settings}>
          {photoData.map((photo, index) => (
            <div key={photo.id}>
              <div
                className={`photo-card ${currentSlide === index ? "active-slide" : ""
                  }`}
              >
                <LazyImage
                  src={photo.url}
                  alt={`Event ${photo.id}`}
                  onClick={() => handleImageClick(photo.url)}
                  className="cursor-pointer"
                />
              </div>
            </div>
          ))}
        </Slider>

        {/* Modal */}
        {previewImage && (
          <div className="hidden lg:flex fixed inset-0 bg-black/80 items-center justify-center z-50">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-6 right-6 text-white text-3xl"
            >
              ✕
            </button>

            <LazyImage
              src={previewImage}
              alt="Preview"
              className="max-h-[70vh] max-w-[75vw] rounded-2xl"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default Highlights;
