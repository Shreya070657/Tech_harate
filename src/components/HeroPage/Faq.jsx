
import React, { useState } from "react";
import FagImage from "../../assets/images/faqimage.webp";

// FAQ Data (unchanged)
const faqs = [
  {
    question: "Who can attend this Session?",
    answer:
      "This session is designed for IT professionals, students, and tech enthusiasts who want to enhance their Cloud & DevOps and Generative AI skills with practical real-world knowledge. Professionals with 1 to 20 years of experience can attend to understand how AI is transforming modern workplaces and careers. Whether you are from Development, Testing, Cloud, DevOps, or Support backgrounds, this session will help you stay relevant in the evolving tech industry. No advanced AI background is required."
  },
  {
    question: "Is this Session beginner friendly?",
    answer:
      "Yes, this session is beginner friendly and designed in a practical, easy-to-understand format. Whether you are new to tech or already working in the IT industry, the concepts will be explained using real-world examples and live demonstrations. Experienced professionals can also benefit by understanding current AI trends, modern tools, and practical industry use cases."
  },
  {
    question: "Will there be hands-on learning",
    answer:
      "Yes, many sessions include practical hands-on learning with live demonstrations and real-world workflows. Participants will get exposure to industry tools, implementation approaches, and guided activities that help in understanding concepts more effectively. The focus is on practical learning rather than only theory.",
  },
  {
    question: "Is this an Online or Offline event?",
    answer:
      "This is an exclusive offline masterclass designed for in-person learning, networking, and practical interaction. Participants will have the opportunity to connect directly with industry professionals, engage in live discussions, and experience hands-on sessions in a collaborative environment.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const styles = `
    .faq-section {
      position: relative;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    }

    .faq-overlay {
      position: absolute;
      inset: 0;
      background: rgba(255, 255, 255, 0.35);
      z-index: 0;
    }

    .faq-fade-top,
    .faq-fade-bottom {
      position: absolute;
      left: 0;
      right: 0;
      height: 70px;
      pointer-events: none;
      z-index: 2;
    }

    .faq-fade-top { top: 0; background: linear-gradient(to bottom, #ffffff, transparent); }
    .faq-fade-bottom { bottom: 0; background: linear-gradient(to top, #ffffff, transparent); }

    /* FAQ: modern stacked accordion */
    .faq-heading { text-align: center; font-weight: 700; font-size: clamp(24px, 4vw, 60px); line-height: 1.05; margin: 0 0 1rem 0; font-family: 'Sora', sans-serif; }

    .faq-list { max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; gap: 1rem; padding: 0 0.5rem; }

    .faq-card { background: #ffffff; border: 1px solid #E5E7EB; border-radius: 1rem; overflow: hidden; transition: border-color .3s ease, box-shadow .3s ease, background-color .15s ease; }
    .faq-card:hover { border-color: #fb923c; box-shadow: 0 8px 24px rgba(249,115,22,0.06); }
    .faq-card[data-open="true"] { border-color: #f97316; box-shadow: 0 10px 30px rgba(249,115,22,0.08); }

    .faq-header { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 0.75rem 1rem; background: transparent; border: none; cursor: pointer; }
    .faq-question { font-weight: 700; font-size: clamp(14px, 1.5vw, 18px); margin: 0; color: #111827; font-family: 'Sora', sans-serif; }

    .faq-icon { width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; transition: transform .3s ease; color: #374151; }
    .faq-card[data-open="true"] .faq-icon { transform: rotate(45deg); }

    .faq-content { overflow: hidden; max-height: 0; transition: max-height .35s ease, padding .25s ease; padding: 0 1rem; }
    .faq-card[data-open="true"] .faq-content { max-height: 400px; padding: 0 1rem 1rem 1rem; }
    .faq-content p { margin: 0; font-family: 'Inter', sans-serif; font-size: clamp(13px, 1.3vw, 16px); }

    /* Accessibility focus */
    .faq-header:focus { outline: 2px solid rgba(249,115,22,0.18); outline-offset: 2px; }
  `;

  return (
    <section
      className="faq-section py-16"
      style={{
        position: "relative",
        backgroundImage: `url(${FagImage})`,
        backgroundSize: "cover",
        backgroundPosition: "bottom center",  // ← change this
        backgroundRepeat: "no-repeat",
      }}
    >
      <style>{styles}</style>
      <div className="faq-overlay" />
      <div className="faq-fade-top" />
      <div className="faq-fade-bottom" />
      <div className="container mx-auto px-4 max-w-screen-xl relative" style={{ zIndex: 1 }}>

        {/* Header */}
        <div className="w-full flex flex-col items-center text-center space-y-3 2xl:space-y-5 mb-10 mt-5">
          <h2 className="faq-heading text-[#06164F]">Frequently Asked <span className="text-[#D68A2E]">Questions</span></h2>
        </div>

        {/* FAQ Items */}
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="faq-card" data-open={isOpen ? "true" : "false"}>
                <button
                  onClick={() => toggleFAQ(index)}
                  className="faq-header"
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${index}`}
                >
                  <h3 className="faq-question">{faq.question}</h3>
                  <span className="faq-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>

                <div id={`faq-content-${index}`} className={`faq-content ${isOpen ? 'mt-3 pt-4' : ''}`} role="region" aria-labelledby={`faq-header-${index}`}>
                  <p className="text-gray-600 leading-7">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
