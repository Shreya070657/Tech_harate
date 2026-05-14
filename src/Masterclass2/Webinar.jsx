import React from "react";
import Image from "./Image/webi.jpeg";

const Webinar = () => {
  const styles = `
    .webinar-section { padding: 2.5rem 3rem; }

    .webinar-inner { max-width: 1350px; margin: 0 auto; }

    .webinar-card {
      display: grid;
      grid-template-columns: 1fr;
      grid-template-areas:
        "image"
        "left";
      gap: 0;
      border: 1px solid #E5E7EB;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 2px 12px rgba(0,0,0,0.07);
      background: white;
      align-items: center;
    }

    @media (min-width: 1024px) {
      .webinar-card { grid-template-columns: 1.2fr 0.8fr; grid-template-areas: "left image"; }
    }

    /* LEFT - CONTENT */
    .webinar-left {
      padding: 1.4rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      justify-content: center;
      grid-area: left;
      align-items: flex-start;
    }

    @media (max-width: 1024px) {
      .webinar-left { order: 2; align-items: center; text-align: center; padding: 1rem; }
    }

    .badge { display: inline-block; padding: 0.25rem 0.75rem; background-color: #EEF2FF; color: #3730A3; border-radius: 9999px; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; width: fit-content; }

    .webinar-title { font-size: 2.25rem; font-weight: 700; color: #1B3A6B; line-height: 1.05; margin: 0 0 0.5rem 0; }
    @media (min-width: 1024px) { .webinar-title { font-size: 3rem; } }
    @media (max-width: 768px) { .webinar-title { font-size: 1.5rem; } }

    .experience-card { border: 1px solid #E5E7EB; border-radius: 12px; padding: 8px; box-shadow: 0 6px 18px rgba(15,23,42,0.04); margin-bottom: 0.5rem; }

    .topic-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
    .topic-item { display: flex; align-items: center; gap: 0.75rem; padding: 6px 10px; border-radius: 8px; font-size: 14px; color: #374151; }
    .topic-icon { flex-shrink: 0; font-size: 0.95rem; color: #1B3A6B; }

    .date-card { background: linear-gradient(135deg, #1B2D5E, #166534); border-radius: 8px; padding: 10px 12px; color: white; margin-top: 0.5rem; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .date-display { font-size: 20px; font-weight: 700; line-height: 1; }
    .date-label { font-size: 0.875rem; opacity: 0.9; }
    .time-info { font-size: 0.85rem; opacity: 0.9; }

    .join-button { padding: 8px 14px; width: auto; text-align: center; border: 2px solid rgba(255,255,255,0.5); border-radius: 10px; color: white; font-size: 0.9rem; font-weight: 600; background: transparent; cursor: pointer; transition: all .25s; }
    .join-button:hover { background: #16A34A; border-color: #16A34A; }

    /* RIGHT - IMAGE */
    .webinar-right { position: relative; min-height: 0; display: flex; align-items: center; justify-content: center; grid-area: image; padding: 12px; }
    @media (max-width: 1024px) { .webinar-right { order: 1; min-height: 260px; padding: 8px; } }

    .webinar-image { width: 100%; max-width: 420px; height: auto; object-fit: cover; object-position: center top; border-radius: 12px; box-shadow: 0 8px 30px rgba(2,6,23,0.08); display: block; }

    .pill { position: absolute; display: flex; align-items: center; gap: 0.4rem; padding: 0.4rem 0.85rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 600; z-index: 10; }
    .live-pill { top: 0.85rem; left: 0.85rem; background: white; color: #1F2937; box-shadow: 0 1px 6px rgba(0,0,0,0.15); }
    .live-dot { width: 0.45rem; height: 0.45rem; background: #DC2626; border-radius: 50%; animation: pulse 1.2s ease-in-out infinite; }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
    .microdegree-pill { top: 0.85rem; right: 0.85rem; background: rgba(0,0,0,0.5); color: white; backdrop-filter: blur(8px); }
  `;

  return (
    <>
      <style>{styles}</style>
      <section className="webinar-section">
        <div className="webinar-inner">
          <div className="webinar-card">

            {/* LEFT - CONTENT */}
            <div className="webinar-left">
              <span className="badge">ONLINE WEBINAR</span>
              <h2 className="webinar-title">
                Build Your Own GenAI App from Scratch using OpenAI API
              </h2>
              <div className="experience-card">
                <ul className="topic-list">
                  <li className="topic-item">
                    <span className="topic-icon">&lt;/&gt;</span>
                    How LLMs interact using API
                  </li>
                  <li className="topic-item">
                    <span className="topic-icon">⏱</span>
                    What happens behind the scenes
                  </li>
                  <li className="topic-item">
                    <span className="topic-icon">💬</span>
                    Prompt → Model → Response flow
                  </li>
                  <li className="topic-item">
                    <span className="topic-icon">✦</span>
                    Tokens, temperature, system prompts
                  </li>
                </ul>
              </div>
              <div className="date-card">
                <div className="date-display">04 April</div>
                <div className="date-label">Saturday · Online Session</div>
                <div className="time-info">
                  🕐 11:00 AM – 12:00 PM IST
                </div>
                <a
                  href="https://youtube.com/live/x3zRwh1DZq8?feature=share"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="join-button"
                >
                  Join Here →
                </a>
              </div>
            </div>

            {/* RIGHT - IMAGE */}
            <div className="webinar-right">
              <img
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