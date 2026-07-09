
import LazyImage from "../LazyImage";

export default function OpportunitySection() {
  return (
    <section className="bg-[#F7F7F7] py-12 px-4 md:py-20 md:px-6 lg:py-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>
          <div className="bg-[#FF7435] rounded-[36px] p-12 text-white shadow-xl">
            <div className="flex items-end gap-2 mb-8">
              <span className="text-8xl md:text-9xl font-bold leading-none">
                30+
              </span>

              <span className="text-5xl md:text-6xl font-bold mb-2">
                Lakh
              </span>
            </div>

            <p className="text-2xl md:text-3xl leading-relaxed font-medium max-w-md">
              Kannadigas working across IT and ITES sectors.
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div>
          <p className="uppercase tracking-[0.2em] text-[#F26430] text-sm font-semibold mb-4">
            THE OPPORTUNITY
          </p>

          <h2 className="text-[#0F172A] text-[clamp(24px,5vw,40px)] lg:text-5xl xl:text-7xl font-bold leading-[0.95] mb-8">
            Bengaluru- the Silicon
            <br />
            Valley of India
          </h2>

          <p className="text-gray-500 text-xl md:text-2xl leading-relaxed mb-12">
            Bengaluru attracts talent from across Bharat. We believe
            Kannadigas, alongside fellow Bharatiyas, should lead the future
            of technology and contribute towards building a stronger and more
            innovative nation.
          </p>

          {/* Images */}
          <div className="grid grid-cols-3 gap-4">
            <LazyImage
              src="/images/bangalore-city.jpg"
              alt=""
              className="rounded-[32px] h-24 sm:h-48 md:h-72 w-full object-cover"
            />

            <LazyImage
              src="/images/team.jpg"
              alt=""
              className="rounded-[32px] h-24 sm:h-48 md:h-72 w-full object-cover"
            />

            <LazyImage
              src="/images/event.jpg"
              alt=""
              className="rounded-[32px] h-24 sm:h-48 md:h-72 w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}