
import React, { useRef, useState } from "react";
import SlickSlider from "react-slick";
import LazyImage from "../LazyImage";

const Slider = SlickSlider.default || SlickSlider;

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

function Photos() {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [previewImage, setPreviewImage] = useState(null);

  console.log(Slider);

  const settings = {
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
  };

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

  const handleImageClick = (url) => {
    if (window.innerWidth >= 1024) {
      setPreviewImage(url);
    }
  };

  return (
    
    <div className="photo-section">
      <style>{`
        .photo-section {
  position: relative;
  background: #f0eeeb;
}

.photo-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: linear-gradient(to bottom, #ffffff, transparent);
  z-index: 1;
  pointer-events: none;
}

.photo-section::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: linear-gradient(to top, #ffffff, transparent);
  z-index: 1;
  pointer-events: none;
}
        .photo-section {
          width: 100%;
          margin: 0 auto;
          padding: 40px 0;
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
          z-index: 2;
        }

        .slick-prev:before,
        .slick-next:before {
          color: #000;
          font-size: 28px;
        }

        .slick-dots li button:before {
          color: #555;
        }

        .slick-dots li.slick-active button:before {
          color: #000;
        }
      `}</style>

      <div className="photo-slider">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#06164F] text-sm font-semibold mb-6 shadow-sm">
          <span>Event Highlights</span>
        </div>

        {/* Heading */}
        <h2 className="max-w-4xl text-[34px] sm:text-[52px] leading-[1.02] font-bold tracking-[-2px] text-[#06164F]">
          Moments from the {""}
          <span className="text-[#D68A2E]">
            ಹರಟೆ
          </span>
        </h2>

        {/* Decorative Divider */}
        <div className="flex items-center gap-3 mt-8 mb-12">

          <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>

          <div className="w-3 h-3 rotate-45 border-2 border-[#D68A2E]"></div>

          <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>

        </div>
        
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
    </div>
  );
}

export default Photos;