import React from "react";

export default function ContributorSection() {
  return (
    <section id="contributor" className="w-full py-20 px-6  rounded-[40px] overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute right-[-100px] top-[-100px] w-[450px] h-[450px] bg-[#F5D9A8] opacity-30 blur-3xl rounded-full"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#1B2B6B] text-sm font-bold mb-8">
          <span>Build with us</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#06164F] max-w-4xl">
          Want to be a{" "}
          <span className="text-[#D68A2E]">
            contributor?
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg sm:text-xl leading-8 text-[#28313d] max-w-4xl">
          Tech Harate is built by the community, for the community.
          If you want to teach, host, or just lend a hand
          at the next meetup — we'd love to hear from you.
        </p>

        {/* Role Chips 
        <div className="flex flex-wrap gap-4 mt-10">

          {[
            "🎤 Speakers",
            "🤍 Volunteers",
            "🎨 Designers",
            "💻 Developers",
            "👑 Community Leads",
          ].map((item) => (
            <div
              key={item}
              className="px-6 py-3 bg-white rounded-full shadow-sm border border-gray-200 text-[#1B2B6B] font-medium text-base sm:text-lg hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              {item}
            </div>
          ))}

        </div>

        {/* CTA Section */}
        <div className="flex flex-col md:flex-row md:items-center gap-5 mt-12">

          <button
            className="bg-[rgb(4,27,63)] hover:bg-[#1E3A8A] transition-all duration-300 text-white text-lg sm:text-xl font-semibold px-10 py-5 rounded-full shadow-[0_15px_35px_rgba(29,78,216,0.25)] hover:scale-105"
          ><a href="https://tally.so/r/Bz2BrN" target="_blank" rel="noopener noreferrer">
              Apply to contribute →
            </a>
          </button>

        </div>

      </div>

    </section>
  );
}