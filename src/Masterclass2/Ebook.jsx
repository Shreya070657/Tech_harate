import React, { useState } from 'react';
import ebookImg from './Image/Ebook.webp';
import EbookBg from './Image/EbookImage.png';

const Ebook = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <section
      id="ebook"
      className="w-full py-6 sm:py-10 lg:py-16 px-5 overflow-hidden relative"
      style={{
  backgroundColor: '#ffffff',
  backgroundImage: `linear-gradient(to right, #ffffff 35%, rgba(255,255,255,0.15) 65%), url(${EbookBg})`,
  backgroundSize: 'cover',
  backgroundPosition: 'right center, center',
  backgroundRepeat: 'no-repeat',
}}
    >

      {/* top/bottom fades */}
      <div
        className="absolute left-0 right-0 top-0 h-[100px] pointer-events-none z-[1]"
        style={{ background: 'linear-gradient(to bottom, #ffffff, rgba(255,255,255,0))' }}
      />
      <div
        className="absolute left-0 right-0 bottom-0 h-[100px] pointer-events-none z-[1]"
        style={{ background: 'linear-gradient(to top, #ffffff, rgba(255,255,255,0))' }}
      />

      <style>{`
        .ebook-shadow {
          box-shadow: 0 0 20px 5px rgba(255, 255, 255, 1);
          transition: all 0.3s ease;
        }

        .ebook-container:hover .ebook-shadow {
          box-shadow: 0 0 20px 5px rgba(129, 206, 234, 0.9);
          transform: scale(1.03) rotate(-1deg);
        }

        .ebook-btn {
          background-color: rgb(4,27,63);
          border: 2px solid transparent;
          transition: all 0.3s ease;
        }

        .ebook-btn:hover {
          background-color: #1E3A8A;
          border-color: #1E3A8A;
          transform: translateY(-2px);
        }
      `}</style>

      {/* MAIN CARD */}
      <div className="max-w-7xl mx-auto relative z-[2]">

        {/* LEFT SIDE */}
        <div className="flex flex-col md:flex-row items-center gap-12 ebook-container">

          {/* IMAGE */}
          <div className="relative">
            <div className="ebook-shadow rounded-[28px] overflow-hidden transform rotate-[-2deg]">
              <img
                src={ebookImg}
                alt="FREE Ebook Cover"
                className="w-64 sm:w-72 lg:w-80 h-auto rounded-[28px]"
              />
            </div>
          </div>

          {/* TEXT */}
          <div className="max-w-xl text-center md:text-left">

            <h2 className="text-4xl lg:text-6xl font-bold text-[#000095] leading-tight">
              Checkout our FREE Ebook
            </h2>

            <p className="mt-6 text-gray-600 text-lg lg:text-2xl leading-relaxed">
              2026 IT industry alli survive & grow agbekaa?
              <br />
              ಕನ್ನಡಿಗರಿಗಾಗಿ future-ready IT career guide.
            </p>

            {/* BUTTON */}
            <button
              onClick={() => setShowForm(true)}
              className="ebook-btn mt-8 inline-flex items-center px-10 py-4 text-white rounded-full font-bold text-xl shadow-lg"
            >
              ⬇ Get Your Ebook Now
            </button>
          </div>
        </div>
        {/* SLIDE-IN FORM */}
        <div
          className={`fixed inset-0 z-50 transition-all duration-500 ${showForm
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
            }`}
        >
          {/* BACKDROP */}
          <div
            onClick={() => setShowForm(false)}
            className="absolute inset-0 bg-black/25 backdrop-blur-[2px]"
          />

          {/* RIGHT SLIDE PANEL */}
          <div
            className={`absolute top-[5%] right-0 h-[90vh] w-full sm:w-[430px] bg-white shadow-[-10px_0_50px_rgba(0,0,0,0.15)] transition-all duration-500 ease-in-out overflow-hidden rounded-l-[30px] ${showForm ? "translate-x-0" : "translate-x-full"
              }`}
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-5 right-5 z-50 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-all flex items-center justify-center text-gray-600 text-2xl"
            >
              ×
            </button>

            {/* FORM */}
            <div className="h-full overflow-hidden pt-3">
              <iframe
                src="https://tally.so/r/w4roLY?transparentBackground=1"
                title="Ebook Form"
                className="w-full h-full border-0"
                scrolling="yes"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ebook;