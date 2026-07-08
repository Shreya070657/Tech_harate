
import React from "react"
import { Link } from "react-router-dom"
import { PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/solid"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faLinkedin,
  faYoutube,
  faInstagram
} from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <footer className="bg-[#1a1f2e]">

      {/* Desktop Footer - 3 Column Layout */}
      <section className="hidden md:block w-full bg-[#1a1f2e]">

        <div className="px-20 py-12">

          {/* 3 Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

            {/* Column 1 - Brand */}
            <div className="border-r border-gray-700 pr-8 break-words flex flex-col items-center text-center">

              <div className="space-y-4">

                {/* Logo */}
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-white">
                    Tech.ಹರಟೆ
                  </h2>
                </div>

                {/* GSTIN */}
                <p className="text-xs text-gray-500 font-light">
                  GSTIN: 29AAJCP3260F2ZB
                </p>

                {/* Description */}
                <p className="text-sm text-gray-400 font-light leading-relaxed break-words">A community-driven platform empowering people through
                  technology, learning, and meaningful collaboration.</p>

                {/* Social Icons */}
                <div className="flex space-x-3 pt-2 justify-center">

                  <a
                    href="https://www.facebook.com/MicroDegree-101072281390361/?modal=admin_todo_tour"
                    className="w-9 h-9 bg-gray-700 rounded-md flex items-center justify-center hover:bg-gray-600 transition"
                  >
                    <FontAwesomeIcon
                      className="text-white text-sm"
                      icon={faFacebook}
                    />
                  </a>

                  <a
                    href="https://www.linkedin.com/company/microdegree/?viewAsMember=true"
                    className="w-9 h-9 bg-gray-700 rounded-md flex items-center justify-center hover:bg-gray-600 transition"
                  >
                    <FontAwesomeIcon
                      className="text-white text-sm"
                      icon={faLinkedin}
                    />
                  </a>

                  <a
                    href="https://www.youtube.com/channel/UCu8l4v6xqQd8LfOfd0kMPsA"
                    className="w-9 h-9 bg-gray-700 rounded-md flex items-center justify-center hover:bg-gray-600 transition"
                  >
                    <FontAwesomeIcon
                      className="text-white text-sm"
                      icon={faYoutube}
                    />
                  </a>

                  <a
                    href="https://www.instagram.com/microdegree.work/?hl=en"
                    className="w-9 h-9 bg-gray-700 rounded-md flex items-center justify-center hover:bg-gray-600 transition"
                  >
                    <FontAwesomeIcon
                      className="text-white text-sm"
                      icon={faInstagram}
                    />
                  </a>

                </div>
              </div>
            </div>

            {/* Column 2 - Contact & Community */}
            <div className="border-r border-gray-700 pr-12 flex flex-col items-center text-center">

              <div className="space-y-6">

                {/* Community */}
                <div className="space-y-2">

                  <h4 className="text-xs font-light text-gray-500 tracking-widest">
                    COMMUNITY
                  </h4>

                  <Link to="/about" className="text-sm text-gray-400 block hover:text-white transition">
                    About Us
                  </Link>

                  <a href="#contributor" className="text-sm text-gray-400 block hover:text-white transition">
                    Become a Contributor
                  </a>

                  {/* <a href="#webinar" className="text-sm text-gray-400 block hover:text-white transition">
                    Online webinar
                  </a> */}

                  <a href="https://www.microdegree.work/it-salary-growth-calculator" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 block hover:text-white transition">
                    Salary Calculator
                  </a>

                  <a href="#events" className="text-sm text-gray-400 block hover:text-white transition">
                    Events
                  </a>


                  <a href="#ebook" className="text-sm text-gray-400 block hover:text-white transition">
                    Ebooks
                  </a>

                  <a href="https://www.microdegree.work/blog" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 block hover:text-white transition">
                    Blogs
                  </a>


                </div>

                <div className="h-px w-16 bg-gray-700/40 mx-auto" />

                {/* Section Heading */}
                <h3 className="text-xs font-light text-gray-500 tracking-widest">
                  GET IN TOUCH
                </h3>

                {/* Email */}
                <div className="flex items-center justify-center space-x-3">

                  <div className="pt-0.5">
                    <EnvelopeIcon className="w-5 h-5 text-blue-500" />
                  </div>

                  <p className="text-sm text-gray-300 break-all">
                    hello@microdegree.work
                  </p>

                </div>



              </div>
            </div>

            {/* Column 3 - Offices */}
            <div className="flex flex-col justify-between items-center text-center">

              <div className="space-y-6">

                <h3 className="text-xs font-light text-gray-500 tracking-widest">
                  OFFICES
                </h3>

                <div className="space-y-4">

                  <div>
                    <h4 className="text-xs font-light text-gray-500 tracking-widest">
                      MANGALURU OFFICE
                    </h4>

                    <p className="text-sm text-gray-400 font-light leading-relaxed">
                      K-tech Innovation Hub, 3rd Floor, Plama Building,
                      Bejai, Mangaluru, Karnataka 575004.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-light text-gray-500 tracking-widest">
                      BENGALURU OFFICE
                    </h4>

                    <p className="text-sm text-gray-400 font-light leading-relaxed">
                      Sri Guruprasad Vasavi Classic 3rd Floor,
                      10th Main Rd, 4th Block, Jayanagar,
                      Bengaluru, Karnataka 560011.
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-8 pt-6 flex justify-between items-center">

            <p className="text-xs text-gray-400 font-light">
              Copyright © MICRODEGREE EDUCATION PRIVATE LIMITED.
              All Rights Reserved.
            </p>

            <div className="flex space-x-6 text-xs text-gray-400">

              <a
                href="https://www.microdegree.work/termsandconditions"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Terms & Conditions
              </a>

              {/* <a
                href="https://www.microdegree.work/refund-and-course-rescheduling-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Refund Policy
              </a> */}

              {/* <a
                href="https://www.microdegree.work/Legal"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Legal & Privacy
              </a> */}

            </div>
          </div>

        </div>
      </section>

      {/* Mobile Footer */}
      <section className="md:hidden w-full bg-[#1a1f2e]">

        <div className="px-6 py-8 space-y-6 text-center">

          {/* Brand */}
          <div className="pb-6 border-b border-gray-700">

            <div className="space-y-4">

              {/* Logo */}
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Tech.ಹರಟೆ
                </h2>
              </div>

              {/* GSTIN */}
              <p className="text-xs text-gray-500 font-light">
                GSTIN: 29AAJCP3260F2ZB
              </p>

              {/* Description */}
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                A community-driven platform empowering people through
                technology, learning, and meaningful collaboration.
              </p>

              {/* Social Icons */}
              <div className="flex space-x-3 pt-2 justify-center">

                <a
                  href="https://www.facebook.com/MicroDegree-101072281390361/?modal=admin_todo_tour"
                  className="w-8 h-8 bg-gray-700 rounded-md flex items-center justify-center hover:bg-gray-600 transition"
                >
                  <FontAwesomeIcon
                    className="text-white text-xs"
                    icon={faFacebook}
                  />
                </a>

                <a
                  href="https://www.linkedin.com/company/microdegree/?viewAsMember=true"
                  className="w-8 h-8 bg-gray-700 rounded-md flex items-center justify-center hover:bg-gray-600 transition"
                >
                  <FontAwesomeIcon
                    className="text-white text-xs"
                    icon={faLinkedin}
                  />
                </a>

                <a
                  href="https://www.youtube.com/channel/UCu8l4v6xqQd8LfOfd0kMPsA"
                  className="w-8 h-8 bg-gray-700 rounded-md flex items-center justify-center hover:bg-gray-600 transition"
                >
                  <FontAwesomeIcon
                    className="text-white text-xs"
                    icon={faYoutube}
                  />
                </a>

                <a
                  href="https://www.instagram.com/microdegree.work/?hl=en"
                  className="w-8 h-8 bg-gray-700 rounded-md flex items-center justify-center hover:bg-gray-600 transition"
                >
                  <FontAwesomeIcon
                    className="text-white text-xs"
                    icon={faInstagram}
                  />
                </a>

              </div>

            </div>
          </div>

          {/* Community */}
          <div className="pb-6 border-b border-gray-700">

            <div className="space-y-3">

              <h2 className="text-xs text-gray-500 font-bold">
                COMMUNITY
              </h2>

              <Link to="/about" className="text-xs text-gray-400 block hover:text-white transition">
                About Us
              </Link>

              <a href="#contributor" className="text-xs text-gray-400 block hover:text-white transition">
                Become a Contributor
              </a>

              <a href="https://www.microdegree.work/it-salary-growth-calculator" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 block hover:text-white transition">
                Salary Calculator
              </a>

              <a href="#events" className="text-xs text-gray-400 block hover:text-white transition">
                Events
              </a>

              <a href="#ebook" className="text-xs text-gray-400 block hover:text-white transition">
                Ebooks
              </a>

              <a href="https://www.microdegree.work/blog" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 block hover:text-white transition">
                Blogs
              </a>

            </div>
          </div>

          {/* Contact */}
          <div className="pb-6 border-b border-gray-700">

            <div className="space-y-4">

              <h2 className="text-xs text-gray-500 font-bold">
                CONTACT US
              </h2>

              {/* Phone */}
              {/* <div className="flex items-center justify-center space-x-3">

                <PhoneIcon className="w-4 h-4 text-pink-500 mt-0.5" />

                <p className="text-xs text-gray-300">
                  0804-710-9999
                </p>

              </div> */}

              {/* Email */}
              <div className="flex items-center justify-center space-x-3">

                <EnvelopeIcon className="w-4 h-4 text-blue-500 mt-0.5" />

                <p className="text-xs text-gray-300">
                  hello@microdegree.work
                </p>

              </div>

              {/* Mangaluru Office */}
              <div className="space-y-2 pt-2">

                <h4 className="text-xs font-light text-gray-500 tracking-widest">
                  MANGALURU OFFICE
                </h4>

                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  K-tech Innovation Hub, 3rd Floor, Plama Building,
                  Bejai, Mangaluru, Karnataka 575004.
                </p>

              </div>

            </div>
          </div>

          {/* Bengaluru Office */}
          <div className="pb-6 border-b border-gray-700">

            <div className="space-y-2">

              <h4 className="text-xs font-light text-gray-500 tracking-widest">
                BENGALURU OFFICE
              </h4>

              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Sri Guruprasad Vasavi Classic 3rd Floor,
                10th Main Rd, 4th Block, Jayanagar,
                Bengaluru, Karnataka 560011.
              </p>

            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-4 space-y-4">

            <p className="text-xs text-gray-400 font-light text-center">
              Copyright © MICRODEGREE EDUCATION PRIVATE LIMITED.
              All Rights Reserved.
            </p>

            <div className="flex justify-center space-x-4 text-xs text-gray-400">

              <a
                href="https://www.microdegree.work/termsandconditions"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Terms & Conditions
              </a>

              {/* <a
                href="https://www.microdegree.work/refund-and-course-rescheduling-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Refund Policy
              </a> */}


              {/* <a
                href="https://www.microdegree.work/Legal"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Legal & Privacy
              </a> */}

            </div>

          </div>

        </div>
      </section>

    </footer>
  )
}

export default Footer