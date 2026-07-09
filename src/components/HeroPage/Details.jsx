
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LazyImage from "../LazyImage";

import img1 from "../../assets/images/apr1.webp";
import img5 from "../../assets/images/May_Image.webp";
import img2 from "../../assets/images/apr2.webp";
import img3 from "../../assets/images/apr3.webp";
import img4 from "../../assets/images/techharatejun.webp";
import "./Details.css";

const Details = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("previous");
  const [openEventId, setOpenEventId] = useState(null);

  const previousEvents = [
    {
      id: 5,
      date: "23",
      month: "MAY",
      weekday: "SAT",
      title: "End-to-End DevOps CI/CD Pipeline with Automation",
      description: [
        "Guest Leader Talk: Daily Productivity Hack at Workplace using AI Flows",
        "Networking Session",
      ],
      time: "9:30 AM – 12:45 PM",
      location: "Jayanagar, Bengaluru",
      image: img5,
    },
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

  const targetDate = new Date("2026-06-27T09:30:00").getTime();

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
    <div id="events" className="w-full px-5 sm:px-8 lg:px-12 py-6 sm:py-10 lg:py-16 overflow-x-hidden details-outer">
      <div className="max-w-7xl mx-auto w-full flex flex-col items-start details-content relative z-10">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#1B2B6B] text-base font-semibold mb-6 shadow-sm">
          <span>Events</span>
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-[24px] sm:text-[36px] md:text-[42px] leading-[1.05] font-bold tracking-[-2px] text-[#06164F]">

          Where the community{" "}

          <span className="text-[#D68A2E]">
            comes together
          </span>

        </h1>

        {/* Toggle */}
        <div className="mt-8 flex justify-start">
          <div className="inline-flex items-center bg-[#ECECEC] rounded-full p-1.5 shadow-sm">

            {/* Upcoming */}
            <button
              onClick={() => setActiveTab("upcoming")}
              className={`px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${activeTab === "upcoming"
                ? "bg-[rgb(4,27,63)] text-white shadow-sm"
                : "text-[#6B7280] hover:text-black"
                }`}
            >
              Upcoming Events
            </button>

            {/* Previous */}
            <button
              onClick={() => setActiveTab("previous")}
              className={`px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${activeTab === "previous"
                ? "bg-[rgb(4,27,63)] text-white shadow-sm"
                : "text-[#6B7280] hover:text-black"
                }`}
            >
              Previous Events
            </button>
          </div>
        </div>

        {/* UPCOMING VIEW 2 */}
        {/*{activeTab === "upcoming" && (
        <div className="relative max-w-5xl w-full mx-auto mt-8 overflow-hidden rounded-[32px] border border-[#E7E5E4] bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)]">

          
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#D68A2E]/10 blur-3xl rounded-full pointer-events-none"></div>

          <div className="relative z-10 px-6 sm:px-10 py-12 sm:py-16 text-center">

            
            <h2 className="text-[30px] sm:text-[44px] md:text-[56px] font-bold leading-[1.05] tracking-[-2px] text-[#0F172A] max-w-4xl mx-auto">
              Stay tuned for our{" "}
              <span className="text-[#D68A2E]">
                upcoming events
              </span>
            </h2>

           
            <p className="mt-6 text-[15px] sm:text-[18px] leading-8 text-[#64748B] max-w-2xl mx-auto">
              We’re preparing more hands-on workshops, expert talks,
              networking meetups, and practical sessions for Kannada IT professionals.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">

               
              <button
                type="button"
                onClick={() =>
                  window.open(
                    "https://chat.whatsapp.com/",
                    "_blank"
                  )
                }
                className="bg-[rgb(4,27,63)] hover:bg-[#102B63] text-white px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-300 hover:scale-105 shadow-md"
              >
                Join Community →
              </button>
              
              <button
                type="button"
                onClick={() => setActiveTab("previous")}
                className="border border-gray-300 hover:border-[#D68A2E] hover:text-[#D68A2E] px-8 py-4 rounded-2xl font-semibold text-base text-[#111827] transition-all duration-300"
              >
                View Previous Events
              </button>

            </div>
          </div>
        </div>
      )} */}

        {/* UPCOMING VIEW */}
        {activeTab === "upcoming" && (
          <div className="relative max-w-6xl w-full mx-auto mt-6 bg-white rounded-[26px] shadow-[0_6px_25px_rgba(0,0,0,0.08)] overflow-hidden border border-gray-100 px-3 py-3">

            <div className="grid grid-cols-1 lg:grid-cols-[0.72fr_1fr] items-center gap-6 lg:gap-8">

              {/* LEFT SECTION */}
              <div className="flex items-center justify-center p-0 h-full">

                <div className="relative w-full h-full overflow-hidden">

                  <LazyImage
                    src={img4}
                    alt="event"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />

                </div>

              </div>

              {/* RIGHT SECTION */}
              <div className="p-3 sm:p-4">

                {/* Heading */}
                <h1 className="text-lg sm:text-[28px] font-bold text-[#0F172A] leading-snug mb-4">
                  Offline Meetup For Kannada IT Professionals
                </h1>

                {/* COUNTDOWN */}
                <div className="bg-gradient-to-r from-[#06164F] via-[#243B7A] to-[#D68A2E] rounded-[16px] px-4 py-3 mb-3 shadow-md">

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
                        How to Build Enterprise App in Claude Code
                      </p>

                      <p className="text-sm">
                        – By Rakesh Kothari
                      </p>

                      <p className="text-sm">
                        Co-Founder, CTO at MicroDegree(15+ Years of Industry Experience)
                      </p>

                    </div>

                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200 my-3"></div>

                  {/* Workshop */}
                  <div className="mb-3">

                    <h3 className="text-base font-bold text-[#111827] mb-2 flex items-center gap-2">
                      🛠 Hands On Workshop 1
                    </h3>

                    <div className="space-y-1 text-gray-700">

                      <p className="text-sm leading-5">
                        <span className="font-semibold text-black">
                          Topic:
                        </span>{" "}
                        Building a Production-Ready AI Agent with LangGraph & Real API Integration
                      </p>

                      <p className="text-sm">
                        By Pranav
                      </p>

                      <p className="text-sm">
                        Generative AI Developer(5+ Years Industry Experience)
                      </p>

                    </div>

                  </div>

                  {/* Divider */}
                  {/* <div className="border-t border-gray-200 my-3"></div> */}

                  {/* Workshop 2 */}
                  {/* <div>

                    <h3 className="text-base font-bold text-[#111827] flex items-center gap-2">
                      🛠 Hands On Workshop 2
                    </h3>

                    <div className="space-y-1 text-gray-700">

                      <p className="text-sm leading-5">
                        <span className="font-semibold text-black">
                          Topic:
                        </span>{" "}
                        Cloud Computing Practicals
                      </p>

                      <p className="text-sm">
                        By Shashikiran
                      </p>

                    </div>

                  </div> */}

                </div>

                {/* BOTTOM ROW */}
                <div className="flex flex-wrap items-center gap-3">

                  {/* DATE CARD */}
                  <div className="bg-[#EEF4FF] border border-[#D6E4FF] rounded-[14px] shadow-sm px-3 py-2 min-w-[145px]">

                    <p className="text-[#2563EB] uppercase text-[9px] tracking-[2px] font-semibold">
                      SATURDAY
                    </p>

                    <h2 className="text-xl font-bold text-[#0F172A] mt-1">
                      18th July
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
                    className="bg-[rgb(4,27,63)] hover:bg-[#1E3A8A] transition-all duration-300 text-white text-lg font-semibold px-10 py-4 rounded-xl shadow-md hover:scale-105"
                  >
                    Join Community →
                  </button>

                </div>

              </div>
            </div>
          </div>
        )}

        {activeTab === "previous" && (
          <section className="mt-6 relative overflow-hidden rounded-[24px] px-4 sm:px-5 md:px-6 py-4 sm:py-5 shadow-[0_10px_35px_rgba(15,23,42,0.04)] border border-gray-200/60 w-full max-w-7xl mx-auto inner-card">

            <div className="w-full relative z-10">

              {/* HEADER */}
              <header className="mb-3 flex items-center justify-between">

                <div>

                  <p className="text-[11px] font-bold tracking-[0.30em] text-[#1D4ED8] uppercase">
                    Previous Events
                  </p>

                </div>

              </header>

              {/* EVENT LIST */}
              <div className="space-y-2.5">

                {previousEvents.map((event) => {

                  const isOpen = openEventId === event.id;

                  return (

                    <div
                      key={event.id}
                      className={`group rounded-[20px] inner-card border border-gray-200/80 shadow-[0_18px_45px_rgba(15,23,42,0.04)] transition-all duration-300 ease-out hover:shadow-[0_22px_60px_rgba(15,23,42,0.08)] hover:border-gray-300/80 ${isOpen
                        ? "ring-1 ring-[#ff7a00]/40 border-[#ff7a00]/50"
                        : ""
                        }`}
                    >

                      {/* TOP BUTTON */}
                      <button
                        type="button"
                        onClick={() => handleToggleEvent(event.id)}
                        className="w-full flex items-start gap-2.5 sm:gap-3 px-3 sm:px-4 py-2.5 text-left"
                      >

                        {/* DATE BADGE */}
                        <div className="flex-shrink-0">

                          <div className="rounded-[16px] border border-gray-200 bg-[#1E293B] px-2.5 py-2 text-center shadow-sm min-w-[64px]">

                            <p className="text-[8px] uppercase tracking-[0.14em] text-white">
                              {event.month}
                            </p>

                            <p className="text-lg font-bold text-[#FF7A00] leading-none">
                              {event.date}
                            </p>

                            <p className="text-[8px] font-medium text-white uppercase tracking-[0.12em]">
                              {event.weekday}
                            </p>

                          </div>

                        </div>

                        {/* CONTENT */}
                        <div className="flex-1 min-w-0">

                          {/* TITLE + ARROW */}
                          <div className="flex items-start justify-between gap-2">

                            <div className="flex-1">

                              <h4 className="text-sm sm:text-base font-semibold text-[#111827] leading-snug">
                                {event.title}
                              </h4>

                            </div>

                            {/* ARROW */}
                            <div className="flex-shrink-0">

                              <span
                                className={`inline-flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-all duration-300 ${isOpen
                                  ? "rotate-90 bg-[#FFF4EB] text-[#FF7A00] border-[#FFB273]"
                                  : "text-gray-500"
                                  }`}
                              >

                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-3.5 w-3.5"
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

                          {/* META */}
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600">

                            {/* TIME */}
                            <span className="inline-flex items-center gap-1.5">

                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="h-3.5 w-3.5 text-[#FF7A00]"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 1.75a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5ZM9.25 5a.75.75 0 0 1 1.5 0v4.19l2.06 2.06a.75.75 0 1 1-1.06 1.06l-2.31-2.31A.75.75 0 0 1 9.25 9V5Z"
                                  clipRule="evenodd"
                                />
                              </svg>

                              {event.time}

                            </span>

                            {/* LOCATION */}
                            <span className="inline-flex items-center gap-1.5">

                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="h-3.5 w-3.5 text-[#2563EB]"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M9.69 18.933a.75.75 0 0 0 .62 0c1.742-.751 6.94-3.448 6.94-9.183A7.25 7.25 0 1 0 2.75 9.75c0 5.735 5.198 8.432 6.94 9.183ZM10 11.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z"
                                  clipRule="evenodd"
                                />
                              </svg>

                              {event.location}

                            </span>

                          </div>

                        </div>

                      </button>

                      {/* EXPANDED CONTENT */}
                      <div
                        className={`grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-4 px-3 sm:px-4 pb-3 overflow-hidden transition-all duration-300 ${isOpen
                          ? "max-h-[600px] opacity-100"
                          : "max-h-0 opacity-0 pointer-events-none"
                          }`}
                      >

                        {/* LEFT */}
                        <div>

                          <ul className="space-y-1.5 text-gray-700 leading-snug pt-1">

                            {event.description.map((bullet) => (

                              <li
                                key={bullet}
                                className="flex items-start gap-2"
                              >

                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FF7A00] flex-shrink-0" />

                                <span className="text-xs sm:text-sm">
                                  {bullet}
                                </span>

                              </li>

                            ))}

                          </ul>

                        </div>

                        {/* IMAGE */}
                        <div className="relative overflow-hidden rounded-[16px] min-h-[160px] max-h-[200px]">

                          <LazyImage
                            src={event.image}
                            alt={event.title}
                            className="absolute inset-0 h-full w-full object-cover hover:scale-105 transition duration-500"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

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