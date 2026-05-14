import React from "react";
import { FaCalendarAlt, FaClock } from "react-icons/fa";

const PastEvents = () => {
  const events = [
            {
      id: 3,
      title: "Building AI Agents with LangChain & Local LLMs",
      desc: "Configured Auto Scaling groups and optimized EC2 workload scaling.",
      day: "18th",
      month: "Apr ",
      date: "Sat, Apr 18, 2026",
      duration: "120 mins",
      time: "09:45 AM – 12:00 PM",
    },
        {
      id: 2,
      title: "Build & Secure a production ready website on AWS and Build a RAG Application",
      desc: "Configured Auto Scaling groups and optimized EC2 workload scaling.",
      day: "7th",
      month: "Mar ",
      date: "Sat, Mar 7, 2026",
      duration: "120 mins",
      time: "09:45 AM – 02:00 PM",
    },
    {
      id: 1,
      title: "How to Switch from current role to Cloud & 5 Step Roadmap to Agentic AI career",
      desc: "Hands-on troubleshooting of containers, networking issues, and real-time debugging scenarios.",
      day: "14th",
      month: "Feb",
      date: "Sat, Feb 14, 2026",
      duration: "120 mins",
      time: "09:45 AM – 02:00 PM",
    },
  ];

  return (
    <section className="py-6 px-4">
      
      {/* MATCHING CONTAINER (Same as Upcoming Section) */}
      <div className="max-w-7xl mx-auto bg-[#f5f6f8] rounded-[16px] shadow-lg p-5 sm:p-8 md:p-10">

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-6">
                        <h2 className="text-xl sm:text-xl font-semibold text-gray-900 flex items-center gap-3 tracking-tight">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100">
                  <i className="fa-solid fa-clock text-blue-600 text-sm"></i>
                </span>
                Previous Events
              </h2>
        </div>

        {/* EVENTS LIST */}
        <div className="space-y-4">

          {events.map((event) => (
            <div
              key={event.id}
              className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border border-gray-200 rounded-xl p-4 hover:shadow-sm transition bg-white"
            >
              
              {/* LEFT SECTION */}
              <div className="flex gap-4">

                {/* DATE BOX */}
                <div className="w-[60px] h-[60px] flex flex-col items-center justify-center bg-gray-100 rounded-lg border text-center shrink-0">
                  <span className="text-sm font-semibold text-gray-900 leading-none">
                    {event.day}
                  </span>
                  <span className="text-[15px] text-gray-500 mt-1">
                    {event.month}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="max-w-[800px]">
                  
                  {/* TITLE */}
                  <h3 className="text-left text-md sm:text-base font-semibold text-gray-900">
                    {event.title}
                  </h3>

                  {/* DESCRIPTION */}
                  {/* <p className="text-sm text-gray-600 mt-1 leading-snug">
                    {event.desc}
                  </p> */}

                  {/* META INFO */}
                  <div className="flex flex-wrap items-center gap-3 text-md text-gray-500">
                    <span className="flex items-center gap-1">
                      <FaCalendarAlt className="text-[12px]" />
                      {event.date}
                    </span>

                    <span className="flex items-center gap-1">
                      <FaClock className="text-[12px]" />
                      {event.time}
                    </span>

                  </div>

                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default PastEvents;