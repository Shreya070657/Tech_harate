
import {
  Users,
  GraduationCap,
  Briefcase,
  BrainCircuit,
  Network,
  Mic,
} from "lucide-react";

const ecosystemItems = [
  {
    title: "Meetups",
    description: "Regular in-person and online tech events.",
    icon: Users,
  },
  {
    title: "Mentorship",
    description: "Guidance from senior engineers and leaders.",
    icon: GraduationCap,
  },
  {
    title: "Career Guidance",
    description: "Resume reviews, interview prep, role mapping.",
    icon: Briefcase,
  },
  {
    title: "Deep-Tech Learning",
    description: "AI, cloud, systems, and emerging tech.",
    icon: BrainCircuit,
  },
  {
    title: "Networking",
    description: "Build long-term professional relationships.",
    icon: Network,
  },
  {
    title: "Guest Speakers",
    description: "Industry leaders sharing real-world insight.",
    icon: Mic,
  },
];

export default function CommunityEcosystem() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Heading */}
        <div className="mb-14">
          <p className="uppercase tracking-[0.2em] text-[#D68A2E] text-sm font-semibold mb-4">
            Community Ecosystem
          </p>

          <h2 className="text-[clamp(24px,5vw,42px)] lg:text-5xl font-bold text-[#06164F] leading-tight">
            Everything you need{" "}
            <span className="text-[#D68A2E]">to grow</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-8">
          {ecosystemItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex flex-col items-start rounded-xl border border-gray-200 bg-white p-5 shadow-sm w-full"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-[#FFF3E8] flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-[#F26430]" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[#06164F] mb-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}