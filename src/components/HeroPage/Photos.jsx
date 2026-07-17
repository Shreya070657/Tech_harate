
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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

const NORMAL_SPEED = 14000;
const BOOST_SPEED = 4200;
const BOOST_HOLD_MS = 2500;
const RESTORE_STEPS = [9000, 11500, NORMAL_SPEED];
const RESTORE_STEP_MS = 400;

/** Shared handlers so slick's cloned arrow elements always call the latest boost logic. */
const arrowActionRef = {
  current: {
    boostForward: () => {},
    boostReverse: () => {},
  },
};

function PrevArrow({ className, style }) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        arrowActionRef.current.boostReverse();
      }}
      aria-label="Speed up scrolling backward"
    />
  );
}

function NextArrow({ className, style }) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        arrowActionRef.current.boostForward();
      }}
      aria-label="Speed up scrolling forward"
    />
  );
}

function getTrackNode(inner) {
  return inner?.track?.node ?? null;
}

function readTranslateX(element) {
  if (!element) return 0;
  const computed = getComputedStyle(element).transform;
  if (!computed || computed === "none") return 0;
  try {
    return new DOMMatrixReadOnly(computed).m41;
  } catch {
    const match = /matrix\((?:[^,]+,){4}\s*([\d.-]+)/.exec(computed);
    return match ? Number(match[1]) : 0;
  }
}

function readTargetTranslateX(track, fallbackX) {
  const inline = track?.style?.transform || "";
  const match = /translate3d\(([\d.-]+)px/.exec(inline);
  if (match) return Number(match[1]);
  return fallbackX;
}

/** Finish the current in-flight transition faster/slower without changing its target. */
function retargetCurrentTransition(inner, nextSpeed) {
  const track = getTrackNode(inner);
  if (!track || !inner?.state?.animating) return;

  const currentX = readTranslateX(track);
  const targetX = readTargetTranslateX(track, currentX);
  const remaining = Math.abs(targetX - currentX);
  if (remaining < 0.5) return;

  const slideWidth = Math.max(inner.state.slideWidth || remaining, 1);
  const fraction = Math.min(1, Math.max(0.08, remaining / slideWidth));
  const duration = Math.max(180, Math.round(nextSpeed * fraction));

  track.style.transition = "none";
  track.style.transform = `translate3d(${currentX}px, 0px, 0px)`;
  void track.offsetWidth;
  track.style.transition = `transform ${duration}ms linear`;
  track.style.transform = `translate3d(${targetX}px, 0px, 0px)`;

  if (inner.animationEndCallback) {
    clearTimeout(inner.animationEndCallback);
  }

  inner.animationEndCallback = setTimeout(() => {
    inner.setState(
      {
        animating: false,
        trackStyle: {
          ...(inner.state.trackStyle || {}),
          transition: "",
          WebkitTransition: "",
          transform: `translate3d(${targetX}px, 0px, 0px)`,
          WebkitTransform: `translate3d(${targetX}px, 0px, 0px)`,
        },
      },
      () => {
        delete inner.animationEndCallback;
      }
    );
  }, duration);
}

function Photos() {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const speedRef = useRef(NORMAL_SPEED);
  const directionRef = useRef("forward");
  const boostTimersRef = useRef([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [previewImage, setPreviewImage] = useState(null);
  const [isInView, setIsInView] = useState(false);

  const clearBoostTimers = useCallback(() => {
    boostTimersRef.current.forEach((id) => window.clearTimeout(id));
    boostTimersRef.current = [];
  }, []);

  const getInner = useCallback(() => sliderRef.current?.innerSlider ?? null, []);

  const setScrollSpeed = useCallback((nextSpeed, { retarget = true } = {}) => {
    speedRef.current = nextSpeed;
    const inner = getInner();
    if (!inner) return;
    // slideHandler reads this.props.speed; keep it aligned without changing React props
    // (changing the Slider `speed` prop would remount track styles and jump).
    try {
      inner.props.speed = nextSpeed;
    } catch {
      /* ignore non-configurable props in rare builds */
    }
    if (retarget) retargetCurrentTransition(inner, nextSpeed);
  }, [getInner]);

  const scheduleSmoothRestore = useCallback(() => {
    clearBoostTimers();
    let delay = BOOST_HOLD_MS;

    RESTORE_STEPS.forEach((stepSpeed, index) => {
      const timer = window.setTimeout(() => {
        const inner = getInner();
        if (index === 0) {
          directionRef.current = "forward";
          speedRef.current = stepSpeed;
          if (inner) {
            try {
              inner.props.speed = stepSpeed;
            } catch {
              /* ignore */
            }
            if (inner.animationEndCallback) {
              clearTimeout(inner.animationEndCallback);
              delete inner.animationEndCallback;
            }
            // Clear any half-finished boost transition, then resume forward marquee.
            inner.setState({ animating: false }, () => {
              if (inner.props.autoplay) inner.autoPlay("update");
              inner.play?.();
            });
          }
          return;
        }

        setScrollSpeed(stepSpeed, { retarget: Boolean(inner?.state?.animating) });
      }, delay);
      boostTimersRef.current.push(timer);
      delay += RESTORE_STEP_MS;
    });
  }, [clearBoostTimers, getInner, setScrollSpeed]);

  const boostForward = useCallback(() => {
    const inner = getInner();
    if (!inner) return;

    directionRef.current = "forward";
    setScrollSpeed(BOOST_SPEED, { retarget: true });
    // Keep autoplay alive; never pause for arrow interaction.
    if (inner.props.autoplay) inner.autoPlay("update");
    scheduleSmoothRestore();
  }, [getInner, scheduleSmoothRestore, setScrollSpeed]);

  const boostReverse = useCallback(() => {
    const inner = getInner();
    if (!inner) return;

    directionRef.current = "reverse";
    speedRef.current = BOOST_SPEED;
    try {
      inner.props.speed = BOOST_SPEED;
    } catch {
      /* ignore */
    }

    // Cancel slick's pending "animation finished" callback so we can redirect
    // without waiting out the full 14s. Do not pause autoplay.
    if (inner.animationEndCallback) {
      clearTimeout(inner.animationEndCallback);
      delete inner.animationEndCallback;
    }

    // Leave the track where it visually is; the next changeSlide retargets the
    // CSS transform from the current computed position (no hard jump).
    inner.setState({ animating: false }, () => {
      inner.changeSlide({ message: "previous" });
      if (inner.props.autoplay) inner.autoPlay("update");
    });

    scheduleSmoothRestore();
  }, [getInner, scheduleSmoothRestore]);

  useEffect(() => {
    arrowActionRef.current = { boostForward, boostReverse };
  }, [boostForward, boostReverse]);

  // Patch slick once: honor speed/direction refs without remounting the slider.
  useEffect(() => {
    let cancelled = false;
    let tries = 0;
    let retryTimer = null;

    const patch = () => {
      if (cancelled) return;
      const inner = sliderRef.current?.innerSlider;
      if (!inner) {
        if (tries < 40) {
          tries += 1;
          retryTimer = window.setTimeout(patch, 50);
        }
        return;
      }
      if (inner.__harateBoostPatched) return;
      inner.__harateBoostPatched = true;

      const originalSlideHandler = inner.slideHandler.bind(inner);
      inner.slideHandler = function patchedSlideHandler(index, dontAnimate = false) {
        try {
          this.props.speed = speedRef.current;
        } catch {
          /* ignore */
        }
        return originalSlideHandler(index, dontAnimate);
      };

      const originalPlay = inner.play.bind(inner);
      // Use the closed-over `inner` instance — setInterval calls play without a `this` binding.
      inner.play = function patchedPlay() {
        if (directionRef.current === "reverse") {
          inner.changeSlide({ message: "previous" });
          return;
        }
        return originalPlay();
      };
    };

    patch();
    return () => {
      cancelled = true;
      if (retryTimer) window.clearTimeout(retryTimer);
      clearBoostTimers();
    };
  }, [clearBoostTimers]);

  const settings = useMemo(
    () => ({
      dots: true,
      infinite: true,
      autoplay: true,
      // 0 + long linear speed = continuous marquee (original behavior).
      autoplaySpeed: 0,
      speed: NORMAL_SPEED,
      cssEase: "linear",
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      centerMode: true,
      centerPadding: "0px",
      pauseOnHover: false,
      swipe: true,
      touchMove: true,
      // Keep true so the 50ms autoplay poll does not interrupt in-flight motion.
      waitForAnimate: true,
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
        boostReverse();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        boostForward();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isInView, boostForward, boostReverse]);

  const handleImageClick = (url) => {
    if (window.innerWidth >= 1024) {
      setPreviewImage(url);
    }
  };

  return (
    <div ref={sectionRef} className="photo-section">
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

        .slick-dots li button:before {
          color: #555;
        }

        .slick-dots li.slick-active button:before {
          color: #000;
        }
      `}</style>

      <div className="photo-slider">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#06164F] text-sm font-semibold mb-6 shadow-sm">
          <span>Event Highlights</span>
        </div>

        <h2 className="max-w-4xl text-[34px] sm:text-[52px] leading-[1.02] font-bold tracking-[-2px] text-[#06164F]">
          Moments from the {""}
          <span className="text-[#D68A2E]">
            ಹರಟೆ
          </span>
        </h2>

        <div className="flex items-center gap-3 mt-8 mb-12">
          <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>
          <div className="w-3 h-3 rotate-45 border-2 border-[#D68A2E]"></div>
          <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>
        </div>

        <Slider ref={sliderRef} {...settings}>
          {photoData.map((photo, index) => (
            <div key={photo.id}>
              <div
                className={`photo-card ${currentSlide === index ? "active-slide" : ""}`}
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
