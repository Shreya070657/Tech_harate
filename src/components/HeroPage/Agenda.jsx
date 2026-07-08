import React from "react";

const Agenda = () => {
  const sessions = [
    { time: "09:00 AM - 09:45 AM", title: "Participation Confirmation" },
    { time: "10:00 AM - 11:30 AM", title: "Agentic AI Session by Industry Expert" },
    { time: "11:30 AM - 12:00 PM", title: "Live Q&A session" },
  ];

  return (
    <section className="py-6 sm:py-10 lg:py-16 px-4">
      <div className="max-w-7xl mx-auto bg-[#f5f6f8] rounded-[16px] shadow-lg p-5 sm:p-8 transition-all duration-300">

        {/* Header */}
        <div className="flex flex-col gap-3 mb-6 text-left">
          <h2 className="text-lg sm:text-xl font-semibold flex items-center gap-3 text-gray-900 tracking-tight">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100">
              <i className="fa-solid fa-star text-blue-600 text-sm"></i>
            </span>
            Agenda
          </h2>
        </div>

        {/* Location */}
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-md mb-6 space-y-4 text-left transition-all duration-300">

          <div className="flex flex-col md:flex-row gap-6">

            {/* LEFT SIDE (existing content unchanged) */}
            <div className="flex-1 space-y-4">

              <div className="flex items-center gap-3 text-gray-700 text-sm sm:text-base">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-50 text-blue-600 text-sm">
                  <i className="fa-solid fa-calendar-days"></i>
                </span>
                <span className="tracking-wide">
                  Saturday, April 18th, 2026
                </span>
              </div>

              <div className="flex items-center gap-3 text-gray-700 text-sm sm:text-base">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-50 text-blue-600 text-sm">
                  <i className="fa-solid fa-clock"></i>
                </span>
                <span className="tracking-wide">
                  09:45 AM – 12:00 PM IST
                </span>
              </div>

              <div className="flex items-center gap-3 text-gray-700 text-sm sm:text-base">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-50 text-blue-600 text-sm">
                  <i className="fa-solid fa-location-dot"></i>
                </span>
                <span className="tracking-wide">
                  ClayWorks Jayanagar
                </span>
              </div>

            </div>

            {/* RIGHT SIDE (MAP ADDED) */}
            <div className="w-full md:w-[400px] h-[200px] rounded-lg overflow-hidden border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14784.593666754907!2d77.576373!3d12.936576!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae152e0a933517%3A0xf701b9686c8e3804!2sClayWorks%20Jayanagar!5e1!3m2!1sen!2sin!4v1775552163001!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
              ></iframe>
            </div>

          </div>

        </div>

        {/* Day Section */}
        <div className="bg-gray-200 rounded-lg px-4 py-2 mb-4 text-left shadow-sm">
          <span className="font-semibold text-gray-800 tracking-wide">
            Complete event details :
          </span>
        </div>

        {/* Agenda Items */}
        <div className="space-y-4 text-left">
          {sessions.map((item, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row md:items-center border-b border-gray-300 pb-4 gap-2 md:gap-6 transition-all duration-200 hover:translate-x-1"
            >
              <span className="text-gray-700 text-sm sm:text-base md:w-48 shrink-0 font-medium tracking-wide">
                {item.time}
              </span>

              <span className="text-gray-800 text-sm sm:text-base tracking-wide">
                {item.title}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Agenda;