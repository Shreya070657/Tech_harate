import React from "react";
import LazyImage from "../LazyImage";

import Image from "../../assets/images/webi.jpeg";
import BlankImage from "../../assets/images/BlankImage.png";

const webinarTopics = [
  {
    icon: "⌘",
    title: "How LLMs",
    subtitle: "interact using API",
    color: "#16A34A",
  },
  {
    icon: "⚙",
    title: "What happens",
    subtitle: "behind the scenes",
    color: "#4F46E5",
  },
  {
    icon: "💬",
    title: "Prompt → Model",
    subtitle: "→ Response flow",
    color: "#DB2777",
  },
  {
    icon: "🗄",
    title: "Tokens, temperature,",
    subtitle: "system prompts",
    color: "#2563EB",
  },
];

const Webinar = () => {
  const styles = `
  
    .webinar-section {
      position: relative;
      overflow: hidden;
    }

    .webinar-section::before {
      content: "";
      position: absolute;
      top: -100px;
      right: -100px;
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, rgba(214,138,46,0.08), transparent 70%);
      filter: blur(20px);
      z-index: 0;
    }

   

    .webinar-inner {
      max-width: 1350px;
      margin: 0 auto;
      position: relative;
      z-index: 10;
    }

    .webinar-card {
      position: relative;

      display: grid;
      grid-template-columns: 1fr;

      border-radius: 32px;
      overflow: hidden;

      background:
        linear-gradient(
          135deg,
          rgba(255,255,255,0.94),
          rgba(255,255,255,0.86)
        );

      backdrop-filter: blur(14px);

      border: 1px solid rgba(255,255,255,0.6);

      box-shadow:
        0 10px 40px rgba(15,23,42,0.08),
        inset 0 1px 0 rgba(255,255,255,0.9);

      align-items: center;
    }

    @media (min-width: 1024px) {
      .webinar-card {
        grid-template-columns: 1.15fr 0.85fr;
      }
    }

    .webinar-left {
      padding: 2rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      justify-content: center;
    }

    @media (min-width: 1024px) {
      .webinar-left {
        padding: 3rem;
      }
    }

    @media (max-width: 768px) {
      .webinar-left {
        padding: 1.5rem;
      }
    }

    .webinar-title {
      font-size: 2rem;
      font-weight: 800;
      line-height: 1.1;
      color: #06164F;
      letter-spacing: -1px;
    }

    @media (min-width: 1024px) {
      .webinar-title {
        font-size: 3.3rem;
      }
    }

    @media (max-width: 768px) {
      .webinar-title {
        font-size: 1.9rem;
      }
    }

    .webinar-description {
      font-size: 1rem;
      line-height: 1.8;
      color: #5B6475;
      max-width: 650px;
    }

    .stats-row {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
    }

    .stat-pill {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-radius: 999px;
      background: rgba(255,255,255,0.75);
      border: 1px solid rgba(229,231,235,0.9);
      box-shadow: 0 4px 12px rgba(0,0,0,0.04);
      font-size: 14px;
      font-weight: 600;
      color: #374151;
    }

    /* TOPIC CARD */

    .experience-card {
      width: 100%;
      border: 1px solid #ECECEC;
      border-radius: 20px;
      overflow: hidden;

      background: rgba(255,255,255,0.85);

      backdrop-filter: blur(10px);

      box-shadow:
        0 10px 30px rgba(15,23,42,0.04);
    }

    .topics-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
    }

    @media (min-width: 768px) {
      .topics-grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    .topic-card-clean {
      padding: 22px 18px;

      display: flex;
      flex-direction: column;
      align-items: flex-start;

      gap: 14px;

      transition: all 0.25s ease;

      background: rgba(255,255,255,0.7);
    }

    .topic-card-clean:hover {
      background: rgba(248,250,252,0.95);
    }

    .topic-card-clean:not(:last-child) {
      border-right: 1px solid #ECECEC;
    }

    @media (max-width: 767px) {

      .topic-card-clean:nth-child(odd) {
        border-right: 1px solid #ECECEC;
      }

      .topic-card-clean:nth-child(-n+2) {
        border-bottom: 1px solid #ECECEC;
      }
    }

    .topic-icon-clean {
      font-size: 18px;
      line-height: 1;
    }

    .topic-text-wrapper {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .topic-title-clean {
      font-size: 14px;
      font-weight: 700;
      color: #14213D;
      line-height: 1.4;
    }

    .topic-subtitle-clean {
      font-size: 13px;
      color: #6B7280;
      line-height: 1.5;
    }

    /* DATE CARD */

    .date-card {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 20px;

      padding: 22px;

      border-radius: 24px;

      background:
        linear-gradient(
          135deg,
          #102A63,
          #166534
        );

      box-shadow:
        0 15px 40px rgba(22,101,52,0.18);
    }

    .date-left {
      display: flex;
      align-items: center;
      gap: 18px;
    }

    .date-box {
      background: rgba(255,255,255,0.15);

      padding: 14px 18px;

      border-radius: 18px;

      backdrop-filter: blur(10px);
    }

    .date-number {
      font-size: 28px;
      font-weight: 800;
      color: white;
      line-height: 1;
    }

    .date-label {
      font-size: 13px;
      color: rgba(255,255,255,0.8);
      margin-top: 4px;
    }

    .time-info {
      color: white;
      font-size: 15px;
      font-weight: 500;
      line-height: 1.7;
    }

    .join-button {
      padding: 14px 24px;
      border-radius: 14px;
      border: none;

      background: white;

      color: #166534;

      font-size: 15px;
      font-weight: 700;

      cursor: pointer;

      transition: all 0.3s ease;

      box-shadow:
        0 6px 18px rgba(255,255,255,0.2);
    }

    .join-button:hover {
      transform: translateY(-2px) scale(1.03);
    }

    /* RIGHT */

    .webinar-right {
      position: relative;

      display: flex;
      align-items: center;
      justify-content: center;

      padding: 2rem;
    }

    .webinar-right::before {
      content: "";
      position: absolute;

      width: 350px;
      height: 350px;

      background:
        radial-gradient(
          circle,
          rgba(34,197,94,0.2),
          transparent 70%
        );

      filter: blur(40px);

      z-index: 0;
    }

    .webinar-image {
      position: relative;
      z-index: 2;

      width: 100%;
      max-width: 430px;

      border-radius: 28px;

      box-shadow:
        0 25px 60px rgba(15,23,42,0.18);

      transition: all 0.35s ease;
    }

    .webinar-image:hover {
      transform: translateY(-6px) rotate(-1deg);
    }

    .floating-badge {
      position: absolute;
      top: 30px;
      left: 30px;

      z-index: 5;

      display: flex;
      align-items: center;
      gap: 8px;

      padding: 10px 16px;

      background: white;

      border-radius: 999px;

      box-shadow:
        0 8px 20px rgba(0,0,0,0.08);

      font-size: 14px;
      font-weight: 700;
      color: #111827;
    }

    .live-dot {
      width: 10px;
      height: 10px;
      background: #DC2626;
      border-radius: 50%;
      animation: pulse 1.3s infinite;
    }

    @keyframes pulse {
      0%,100% { opacity: 1; }
      50% { opacity: 0.3; }
    }

  `;

  return (
    <>
      <style>{styles}</style>

      <section
        id="webinar"
        className="py-10 sm:py-14 lg:py-20 px-4 webinar-section"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(255,255,255,0.75),
              rgba(255,255,255,0.82)
            ),
            url(${BlankImage})
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="webinar-inner">

          {/* TOP */}
          <div className="mb-12">

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#06164F] text-sm font-semibold mb-5 shadow-sm">
              Online Webinar
            </div>

            <h2 className="max-w-4xl webinar-title">
              Live sessions,{" "}
              <span style={{ color: "#D68A2E" }}>
                every week
              </span>
            </h2>

            <div className="flex items-center gap-3 mt-8 mb-8">
              <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>

              <div className="w-3 h-3 rotate-45 border-2 border-[#D68A2E]"></div>

              <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>
            </div>

          </div>

          {/* CARD */}
          <div className="webinar-card">

            {/* LEFT */}
            <div className="webinar-left">

              {/* TITLE */}
              <h3 className="text-[42px] leading-[1.08] font-extrabold tracking-[-2px] text-[#06164F]">
                Build Your Own GenAI App from Scratch using OpenAI API
              </h3>

              {/* DESCRIPTION */}
              <p className="webinar-description">
                A practical hands-on session to help you understand
                how GenAI applications work behind the scenes and
                build your own AI-powered app using OpenAI APIs.
              </p>

              {/* TOPICS */}
              <div className="experience-card">

                <div className="topics-grid">

                  {webinarTopics.map((topic, index) => (

                    <div className="topic-card-clean" key={index}>

                      <div
                        className="topic-icon-clean"
                        style={{
                          color: topic.color,
                        }}
                      >
                        {topic.icon}
                      </div>

                      <div className="topic-text-wrapper">

                        <div className="topic-title-clean">
                          {topic.title}
                        </div>

                        <div className="topic-subtitle-clean">
                          {topic.subtitle}
                        </div>

                      </div>

                    </div>

                  ))}

                </div>

              </div>

              {/* DATE */}
              <div className="date-card">

                <div className="date-left">

                  <div className="date-box">

                    <div className="date-number">
                      04
                    </div>

                    <div className="date-label">
                      April
                    </div>

                  </div>

                  <div className="time-info">

                    <div>
                      Saturday · Online Session
                    </div>

                    <div>
                      🕐 11:00 AM – 12:00 PM IST
                    </div>

                  </div>

                </div>

                <a
                  href="https://youtube.com/live/x3zRwh1DZq8?feature=share"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="join-button">
                    Join Here →
                  </button>
                </a>

              </div>

            </div>

            {/* RIGHT */}
            <div className="webinar-right">


              <LazyImage
                src={Image}
                alt="Webinar Poster"
                className="webinar-image"
              />

            </div>

          </div>

        </div>
      </section>
    </>
  );
};

export default Webinar;