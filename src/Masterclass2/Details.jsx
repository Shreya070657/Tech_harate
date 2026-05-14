import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import img1 from "./Image/apr1.webp";
import img2 from "./Image/apr2.webp";
import img3 from "./Image/apr3.webp";
import img4 from "./Image/Tech_may.jpg";

const Details = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("previous");
  const [openEventId, setOpenEventId] = useState(null);

  const previousEvents = [
    {
      id: 1,
      date: "18",
      month: "APR",
      weekday: "SAT",
      title: "Building AI Agents with LangChain & Local LLMs",
      description: [
        "Understanding user intent & AI reasoning",
        "Building AI agents with LangChain",
        "Tool usage & automated actions",
        "End-to-end task automation",
      ],
      time: "9:45 AM – 12:00 PM",
      location: "Jayanagar, Bengaluru",
      image: img1,
    },
    {
      id: 2,
      date: "07",
      month: "MAR",
      weekday: "SUN",
      title: "Build & Secure a production ready website on AWS and Build a RAG Application",
      description: [
        "Build & Secure a Production-Ready Website on AWS",
        "Build a Production-Ready RAG Application in 60 Mins",
        "Live Q&A with Industry Experts",
      ],
      time: "09:30 PM – 01:30 PM",
      location: "Jayanagar, Bengaluru",
      image: img2,
    },
    {
      id: 3,
      date: "14",
      month: "FEB",
      weekday: "SAT",
      title: "How to Switch from current role to Cloud & 5 Step Roadmap to Agentic AI career",
      description: [
        "How to Switch from your Current role to Cloud",
        "5 Step Roadmap to Agentic AI Career",
        "Live Q&A with Industry Experts",
        "Networking with IT Professionals",
      ],

      time: "9:45 AM – 2:00 PM",
      location: "Jayanagar, Bengaluru",
      image: img3,
    },
  ];

  const handleToggleEvent = (id) => {
    setOpenEventId((current) => (current === id ? null : id));
  };

  const targetDate = new Date("2026-05-23T09:30:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(
            difference / (1000 * 60 * 60 * 24)
          ),

          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
          ),

          minutes: Math.floor(
            (difference % (1000 * 60 * 60)) /
            (1000 * 60)
          ),

          seconds: Math.floor(
            (difference % (1000 * 60)) / 1000
          ),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  useEffect(() => {
    const handleActivate = () => setActiveTab("upcoming");
    window.addEventListener('activate-upcoming-tab', handleActivate);
    return () => window.removeEventListener('activate-upcoming-tab', handleActivate);
  }, []);

  return (
    <div id="events" className="w-full bg-white px-4 py-6 sm:px-6 sm overflow-x-hidden">
      <div className="max-w-6xl mx-auto w-full">

        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 px-1">
          Events
        </h2>

        {/* Toggle */}
        <div className="flex justify-center mb-8 sm:mb-12 px-1">
          <div className="flex w-full max-w-md sm:max-w-none sm:w-auto bg-gray-200 rounded-lg p-1.5 sm:p-2 gap-1 sm:gap-0">
            <button
              onClick={() => setActiveTab("upcoming")}
              className={`flex-1 sm:flex-none px-3 py-2.5 sm:px-6 sm:py-2 rounded-md sm:rounded-lg text-sm sm:text-base font-semibold transition-colors ${activeTab === "upcoming"
                ? "bg-blue-800 text-white"
                : "text-gray-700"
                }`}
            >
              Upcoming Events
            </button>

            <button
              onClick={() => setActiveTab("previous")}
              className={`flex-1 sm:flex-none px-3 py-2.5 sm:px-6 sm:py-2 rounded-md sm:rounded-lg text-sm sm:text-base font-semibold transition-colors ${activeTab === "previous"
                ? "bg-blue-800 text-white"
                : "text-gray-700"
                }`}
            >
              Previous Events
            </button>
          </div>
        </div>


        {/* UPCOMING VIEW */}
{activeTab === "upcoming" && (
  <div className="relative max-w-6xl w-full mx-auto mt-2 bg-white rounded-[22px] shadow-[0_6px_25px_rgba(0,0,0,0.08)] overflow-hidden border border-gray-100">

    <div className="grid grid-cols-1 lg:grid-cols-[0.68fr_1fr] items-center">

      {/* LEFT SECTION */}
      <div className="flex items-center justify-center p-0 h-full">

        <div className="relative w-full h-full overflow-hidden">

          <img
            src={img4}
            alt="event"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />

        </div>

      </div>

      {/* RIGHT SECTION */}
      <div className="p-3 sm:p-4">

        {/* Heading */}
        <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] leading-tight mb-3">
          Offline Meetup For Kannada IT Professionals
        </h1>

        {/* COUNTDOWN */}
        <div className="bg-gradient-to-r from-[#1D4ED8] via-[#7C3AED] to-[#F97316] rounded-xl px-3 py-2 mb-3 shadow-md">

          <div className="flex items-center justify-between text-white">

            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item, idx) => (
              <React.Fragment key={item.label}>

                <div className="text-center flex-1">

                  <h2 className="text-xl font-bold">
                    {item.value}
                  </h2>

                  <p className="text-[9px] uppercase tracking-[1px] text-white/80">
                    {item.label}
                  </p>

                </div>

                {idx !== 3 && (
                  <span className="text-base font-bold opacity-60">
                    :
                  </span>
                )}

              </React.Fragment>
            ))}

          </div>
        </div>

        {/* DETAILS CARD */}
        <div className="bg-[#FAFBFF] border border-gray-100 shadow-sm rounded-[16px] p-3 mb-3">

          {/* Guest Leader Talk */}
          <div className="mb-3">

            <h3 className="text-base font-bold text-[#111827] mb-2 flex items-center gap-2">
              🎤 Guest Leader Talk
            </h3>

            <div className="space-y-1 text-gray-700">

              <p className="text-sm leading-5">
                <span className="font-semibold text-black">
                  Topic:
                </span>{" "}
                Daily Productivity Hack at Workplace Using AI Flows
              </p>

              <p className="text-sm">
                – By Shadakshari Soppimath
              </p>

              <p className="text-sm">
                Architect - Software Engineering
              </p>

              <p className="text-sm ">
                15+ Years Work Experience
              </p>

            </div>

          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-3"></div>

          {/* Workshop */}
          <div className="mb-3">

            <h3 className="text-base font-bold text-[#111827] mb-2 flex items-center gap-2">
              🛠 Hands On Workshop
            </h3>

            <div className="space-y-1 text-gray-700">

              <p className="text-sm leading-5">
                <span className="font-semibold text-black">
                  Topic:
                </span>{" "}
                End-to-End DevOps CI/CD Pipeline with Automation
              </p>

              <p className="text-sm">
                By Expert Trainer @MicroDegree
              </p>

            </div>

          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-3"></div>

          {/* Networking */}
          <div>

            <h3 className="text-base font-bold text-[#111827] flex items-center gap-2">
              🤝 Networking Session
            </h3>

            <p className="text-sm text-gray-600 mt-1 leading-5">
              Connect, collaborate, and grow with Kannada IT professionals.
            </p>

          </div>

        </div>

        {/* BOTTOM ROW */}
        <div className="flex flex-wrap items-center gap-3">

          {/* DATE CARD */}
          <div className="bg-[#EEF4FF] border border-[#D6E4FF] rounded-[14px] shadow-sm px-3 py-2 min-w-[145px]">

            <p className="text-[#2563EB] uppercase text-[9px] tracking-[2px] font-semibold">
              SATURDAY
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-1">
              23 May
            </h2>

            <p className="text-gray-500 text-xs mt-1">
              9:30 AM – 12:45 PM
            </p>

          </div>

          {/* REGISTER BUTTON */}
          <button
            type="button"
            onClick={() =>
              window.open(
                "https://tally.so/r/xXa4E9",
                "_blank"
              )
            }
            className="bg-[#1D4ED8] hover:bg-[#1E3A8A] transition-all duration-300 text-white text-lg font-semibold px-10 py-4 rounded-xl shadow-md hover:scale-105"
          >
            Register Now →
          </button>

        </div>

      </div>
    </div>
  </div>
)}


        {activeTab === "previous" && (
          <section className="bg-[#f5f5f7] rounded-3xl px-4 sm:px-5 md:px-6 py-4 sm:py-5 md:py-6 shadow-sm border border-gray-200/70 max-w-7xl mr-auto -ml-6 sm:-ml-8 md:-ml-14">
            <div className="w-full">
              <header className="mb-3 sm:mb-4">
                <p className="text-xs sm:text-sm font-bold tracking-[0.18em] text-black uppercase mb-0">
                  Previous Events
                </p>
              </header>

              <div className="space-y-2.5 sm:space-y-3">
                {previousEvents.map((event) => {
                  const isOpen = openEventId === event.id;

                  return (
                    <div
                      key={event.id}
                      className={`group rounded-2xl sm:rounded-3xl bg-white border border-gray-200/80 shadow-[0_18px_45px_rgba(15,23,42,0.04)] transition-all duration-300 ease-out hover:shadow-[0_22px_60px_rgba(15,23,42,0.08)] hover:border-gray-300/80 hover:bg-blue-50/50 ${isOpen ? "ring-1 ring-[#ffa00]/50 border-[#ff7a00]/60" : ""
                        }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleEvent(event.id)}
                        className="w-full flex items-stretch gap-2.5 sm:gap-3 px-3 sm:px-3.5 md:px-4 py-2.5 sm:py-3"
                      >
                        {/* Date badge */}
                        <div className="flex-shrink-0">
                          <div className="rounded-xl sm:rounded-2xl border border-gray-200 bg-gray-700 px-2.5 py-2 sm:px-5 sm:py-2 text-center shadow-[0_8px_22px_rgba(15,23,42,0.04)]">
                            <p className="text-[10px] uppercase tracking-[0.18em]  text-white mb-0.5">
                              {event.month}
                            </p>
                            <p className="text-base sm:text-lg md:text-xl font-semibold text-orange-500 leading-none">
                              {event.date}
                            </p>
                            <p className="mt-1 text-[10px] font-medium text-white uppercase tracking-[0.16em]">
                              {event.weekday}
                            </p>
                          </div>
                        </div>

                        {/* Main content */}
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h4 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 leading-snug line-clamp-2">
                                {event.title}
                              </h4>
                            </div>

                            {/* Arrow icon */}
                            <div className="flex-shrink-0 pl-1 sm:pl-1.5 flex items-center h-full">
                              <span
                                className={`inline-flex h-6 w-6 sm:h-6.5 text-black sm:w-6.5 items-center justify-center rounded-full border border-black bg-white shadow-[0_6px_16px_rgba(15,23,42,0.06)]  transition-all duration-300 ${isOpen
                                  ? "rotate-90 bg-[#ff7a00]/5 text-[#ff7a00] border-[#ff7a00]/40"
                                  : "group-hover:text-gray-700 group-hover:-translate-y-0.5"
                                  }`}
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-3 w-3"
                                  viewBox="0 0 20 20"
                                  fill="currentColor"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M7.22 4.47a.75.75 0 0 1 1.06 0l5.25 5.25a.75.75 0 0 1 0 1.06l-5.25 5.25a.75.75 0 1 1-1.06-1.06L11.94 10 7.22 5.53a.75.75 0 0 1 0-1.06Z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              </span>
                            </div>
                          </div>

                          {/* Metadata row */}
                          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] sm:text-sm text-gray-700">
                            <span className="inline-flex items-center gap-1.5">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="h-3.5 w-3.5 text-[#ff7a00]"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 1.75a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5ZM9.25 5a.75.75 0 0 1 1.5 0v4.19l2.06 2.06a.75.75 0 1 1-1.06 1.06l-2.31-2.31A.75.75 0 0 1 9.25 9V5Z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span>{event.time}</span>
                            </span>

                            <span className="inline-flex items-center gap-1.5 text-gray-700">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="h-3.5 w-3.5 text-sky-600"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M9.69 18.933a.75.75 0 0 0 .62 0c1.742-.751 6.94-3.448 6.94-9.183A7.25 7.25 0 1 0 2.75 9.75c0 5.735 5.198 8.432 6.94 9.183ZM10 11.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span>{event.location}</span>
                            </span>
                          </div>
                        </div>
                      </button>

                      {/* Expanded content */}
                      <div
                        className={`grid grid-cols-1 md:grid-cols-[1.2fr_0.9fr] gap-6 px-5 pb-5 overflow-hidden transition-all duration-300 ease-out ${isOpen
                          ? "max-h-[700px] opacity-100 translate-y-0"
                          : "max-h-0 opacity-0 -translate-y-1 pointer-events-none"
                          }`}
                      >

                        {/* LEFT CONTENT */}
                        <div className="flex flex-col justify-between">

                          {/* Bullet Points */}
                          <ul className="space-y-3 text-[18px] text-gray-700 leading-relaxed mt-4 pl-20">
                            {event.description.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-3">

                                {/* Orange Dot */}
                                <span className="mt-2 h-2 w-2 rounded-full bg-[#ff7a00]" />

                                <span>{bullet}</span>

                              </li>
                            ))}
                          </ul>


                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="relative overflow-hidden rounded-3xl min-h-[260px] -translate-y-2">

                          <img
                            src={event.image}
                            alt={event.title}
                            className="absolute inset-0 h-full w-full object-cover hover:scale-105 transition duration-500"
                          />

                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                        </div>

                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

      </div>
    </div>
  );
};

export default Details;