
import { ArrowRight } from "lucide-react";
import LazyImage from "../LazyImage";

export default function AnchorSection() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D68A2E] font-semibold text-xs sm:text-sm mb-4 sm:mb-5">
              Our Anchor
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#06164F] leading-tight">
              Powered by{" "}
              <span className="text-[#D68A2E]">MicroDegree</span>
            </h2>

            <p className="mt-5 sm:mt-8 text-base sm:text-lg text-gray-700 leading-7 sm:leading-9">
              This initiative has been launched by <strong>MicroDegree</strong>,
              Karnataka's leading tech skilling platform, with a vision to
              safeguard Kannadigas from layoffs and help them move towards
              sustainable, high-growth technology careers.
            </p>

            <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-700 leading-7 sm:leading-9">
              MicroDegree acts as the anchor while ensuring the movement grows
              through a strong volunteer-led ecosystem.
            </p>

            <a
              href="https://microdegree.work/"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 sm:mt-10 inline-flex w-full sm:w-auto items-center justify-center gap-3 border border-[#06164F] text-[#06164F] px-6 sm:px-8 py-3 md:py-3.5 lg:py-4 rounded-full font-semibold text-[13px] md:text-sm lg:text-base transition-all duration-300 hover:bg-[#06164F] hover:text-white"
            >
              Learn about MicroDegree
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Right Image */}
          <div className="order-1 lg:order-2 relative">
            <LazyImage
              src="/images/microdegree-event.jpg"
              alt="MicroDegree Event"
              className="w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto rounded-2xl sm:rounded-3xl object-cover shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
}