import React from 'react';
import certImg from './Image/TechharateCertification.png';

const Certificate = () => {
  return (
    <section className="py-6 sm:py-10 lg:py-16 px-4 overflow-hidden relative bg-white">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#06164F] text-sm font-semibold mb-6 shadow-sm">
          <span>Certificate</span>
        </div>

        {/* Heading */}
        <h2 className="max-w-4xl text-[34px] sm:text-[52px] leading-[1.02] font-bold tracking-[-2px] text-[#06164F]">
          Tech.ಹರಟೆ{" "}
          <span className="text-[#D68A2E]">
            Participation Certificate
          </span>
        </h2>

        {/* Decorative Divider */}
        <div className="flex items-center gap-3 mt-8 mb-12">
          <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>
          <div className="w-3 h-3 rotate-45 border-2 border-[#D68A2E]"></div>
          <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>
        </div>

        {/* Image Container */}
        <div className="w-full max-w-[800px] mx-auto relative rounded-[20px] p-2 sm:p-4 bg-gradient-to-br from-[#F8EEDC]/40 to-transparent border border-[#ECECEC] shadow-sm">
          <img
            src={certImg}
            alt="Tech.ಹರಟೆ Participation Certificate"
            className="w-full h-auto rounded-[12px] shadow-[0_8px_25px_rgba(0,0,0,0.08)] select-none"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            style={{ WebkitTouchCallout: "none" }}
          />
        </div>
      </div>
    </section>
  );
};

export default Certificate;
