import React, { useState } from "react";

// FAQ Data (unchanged)
const faqs = [
  {
    question: "Who can attend this Session?",
    answer:
      "This Session is designed for All the Working IT Professionals with 1 to 20 Years of experience who want to enhance their generative AI skills.",
  },
  {
    question: "Is this Session beginner friendly?",
    answer:
      "Yes, the session is designed to be understandable for both beginners and experienced professionals.",
  },
  {
    question: "Will there be hands-on learning",
    answer:
      "Yes, Many sessions include practical hands on",
  },
  {
    question: "Is this an Online or Offline event?",
    answer:
      "This is an exclusive Offline Masterclass",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const styles = `
    /* FAQ: modern stacked accordion */
    .faq-heading { text-align: center; font-weight: 700; font-size: 2.25rem; line-height: 1.05; margin: 0 0 1rem 0; }
    @media (min-width: 1024px) { .faq-heading { font-size: 3.75rem; } }

    .faq-list { max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; gap: 1rem; padding: 0 0.5rem; }

    .faq-card { background: #ffffff; border: 1px solid #E5E7EB; border-radius: 1rem; overflow: hidden; transition: border-color .3s ease, box-shadow .3s ease, background-color .15s ease; }
    .faq-card:hover { border-color: #fb923c; box-shadow: 0 8px 24px rgba(249,115,22,0.06); }
    .faq-card[data-open="true"] { border-color: #f97316; box-shadow: 0 10px 30px rgba(249,115,22,0.08); }

    .faq-header { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 0.75rem 1rem; background: transparent; border: none; cursor: pointer; }
    .faq-question { font-weight: 700; font-size: 1.05rem; margin: 0; color: #111827; }

    .faq-icon { width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; transition: transform .3s ease; color: #374151; }
    .faq-card[data-open="true"] .faq-icon { transform: rotate(45deg); }

    .faq-content { overflow: hidden; max-height: 0; transition: max-height .35s ease, padding .25s ease; padding: 0 1rem; }
    .faq-card[data-open="true"] .faq-content { max-height: 400px; padding: 0 1rem 1rem 1rem; }
    .faq-content p { margin: 0; }

    /* Accessibility focus */
    .faq-header:focus { outline: 2px solid rgba(249,115,22,0.18); outline-offset: 2px; }
  `;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-12 max-w-screen-xl mb-16">
      <style>{styles}</style>

      {/* Header */}
      <div className="w-full flex flex-col items-center text-center space-y-3 2xl:space-y-5 mb-10 mt-5">
        <h2 className="faq-heading">Frequently Asked Questions</h2>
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
  );
}
