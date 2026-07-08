
export default function MissionSection() {
  return (
    <section className="py-12 px-4 md:py-16 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
        {/* Small heading */}
        <div className="mb-8 flex items-center gap-4">
          <p className="mb-4 uppercase tracking-[0.2em] text-[#D68A2E] text-sm font-semibold">
            Our Mission
          </p>
        </div>

        {/* Main Heading */}
        <h1 className="
          font-serif
          font-semibold
          leading-[1.2]
          tracking-[-0.04em]
          text-[#06164F]
          text-[24px]
          md:text-[32px]
          lg:text-5xl
        ">
          Helping ಕನ್ನಡಿಗರು become{" "}
          <span className="text-[#D68A2E]">
            layoff-proof, future-ready,
          </span>
          {" "}and unlock{" "}
          <span className="text-[#D68A2E]">
            high-paying careers.
          </span>
        </h1>

      </div>
    </section>
  );
}