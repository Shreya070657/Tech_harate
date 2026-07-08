
import React from "react";

function Wa() {
  return (
    <section className="py-6 sm:py-10 lg:py-16 px-[20px] relative overflow-hidden" style={{ backgroundColor: "#FAF3EC" }}>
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

      <div className="max-w-[1250px] mx-auto relative z-10">

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl text-[#06164F] font-bold text-center mb-10">
          MicroDegree <span className="text-[#D68A2E]">Tech Community</span>
        </h2>

        {/* HEADER */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-[16px] md:gap-[24px] mb-[50px]">

          {/* WhatsApp Icon */}
          <div className="flex items-center justify-center w-[58px] h-[58px] bg-[#25D366] rounded-full shadow-md animate-[bounce_2.8s_ease-in-out_infinite]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              className="w-6 h-6 fill-white"
            >
              <path d="M16 .4C7.2.4 0 7.6 0 16.4c0 2.9.8 5.7 2.2 8.2L0 32l7.8-2.2c2.4 1.3 5.1 2 8.2 2 8.8 0 16-7.2 16-16S24.8.4 16 .4zm0 29.2c-2.5 0-5-.7-7.1-1.9l-.5-.3-4.6 1.3 1.3-4.5-.3-.5C3.6 21.5 3 19 3 16.4 3 9.3 8.9 3.4 16 3.4s13 5.9 13 13-5.9 13.2-13 13.2zm7.2-9.8c-.4-.2-2.3-1.1-2.7-1.3-.3-.1-.6-.2-.8.2-.3.4-1 1.3-1.3 1.6-.2.2-.4.3-.8.1-.4-.2-1.7-.6-3.2-2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.2.1-.5 0-.7-.1-.2-.9-2.2-1.2-3-.3-.7-.6-.7-.8-.7h-.7c-.2 0-.6.1-.9.5-.3.4-1.2 1.2-1.2 3 0 1.8 1.3 3.5 1.5 3.8.2.2 2.6 4 6.3 5.6.9.4 1.6.6 2.2.8.9.3 1.7.2 2.4.1.7-.1 2.3-.9 2.6-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5z" />
            </svg>
          </div>

          {/* Text Content */}
          <div className="max-w-[650px] text-center md:text-left">

            <h2 className="text-[22px] md:text-[28px] font-semibold mb-[16px] text-[#111]">
              Join our WhatsApp Community
            </h2>

            {/* Join Button */}
            <a
              href="https://whatsapp.com/channel/0029Vb7aofqChq6NT82ry32N"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[rgb(4,27,63)] text-white px-8 py-2.5 rounded-full font-semibold inline-flex items-center gap-2 transition-all duration-200 hover:bg-[#1E3A8A] hover:scale-[1.03]"
            >
              Join Community
            </a>

          </div>
        </div>

        {/* BENEFITS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[25px]">

          <div className="bg-white rounded-[16px] p-[25px] shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
            <h3 className="font-semibold text-lg mb-2 text-gray-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-[0_8px_18px_rgba(59,130,246,0.35)]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M12 3a5 5 0 0 1 5 5v1h1a3 3 0 0 1 3 3v5a2 2 0 0 1-2 2h-2v-3a5 5 0 1 0-10 0v3H5a2 2 0 0 1-2-2v-5a3 3 0 0 1 3-3h1V8a5 5 0 0 1 5-5Zm3 13a3 3 0 1 0-6 0v3h6v-3Z" />
                </svg>
              </span>
              Kannada Tech Community
            </h3>
            <p className="text-gray-600 text-sm">
              A community by MicroDegree where developers, IT professionals, and learners connect to explore and discuss emerging technologies.
            </p>
          </div>

          <div className="bg-white rounded-[16px] p-[25px] shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
            <h3 className="font-semibold text-lg mb-2 text-gray-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-amber-500 text-white flex items-center justify-center shadow-[0_8px_18px_rgba(249,115,22,0.35)]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v2H2V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm15 9v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8h20Zm-6 3h-2v2h-2v-2h-2v-2h2v-2h2v2h2v2Z" />
                </svg>
              </span>
              Tech Events & Learning
            </h3>
            <p className="text-gray-600 text-sm">
              Get updates on tech meetups, community discussions, and sessions on GenAI, Cloud, DevOps, and other future technologies.
            </p>
          </div>

          <div className="bg-white rounded-[16px] p-[25px] shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
            <h3 className="font-semibold text-lg mb-2 text-gray-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-[0_8px_18px_rgba(16,185,129,0.35)]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M12 2a1 1 0 0 1 .707.293l2.5 2.5a1 1 0 0 1-.414 1.659l-1.146.327.93 1.61a1 1 0 0 1-.366 1.366l-1.04.6V14h3a3 3 0 0 1 3 3v3a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-3a3 3 0 0 1 3-3h3v-3.645l-1.04-.6a1 1 0 0 1-.366-1.366l.93-1.61-1.146-.327a1 1 0 0 1-.414-1.659l2.5-2.5A1 1 0 0 1 12 2Z" />
                </svg>
              </span>
              Career Growth & Opportunities
            </h3>
            <p className="text-gray-600 text-sm">
              We share career insights, real-world learnings, and opportunities to help Kannadigas grow as global tech talent.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Wa;