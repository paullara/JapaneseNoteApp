import Reveal from "@/components/landing/Reveal";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Anna Polo",
      role: "Japanese Beginner",
      initials: "AP",
      message:
        "I finally have one place to organize all the Japanese vocabulary I learn every day.",
    },
    {
      name: "Paul Sales",
      role: "Self-taught Learner",
      initials: "JP",
      message:
        "Saving grammar notes makes it easier to revisit lessons and understand sentence structures.",
    },
    {
      name: "Mei Sales",
      role: "Japanese Enthusiast",
      initials: "MS",
      message:
        "I love being able to create my own sentences using the vocabulary I've collected.",
    },
  ];

  return (
    <section className="w-full px-6 py-24">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {/* Section Heading */}
        <Reveal direction="up">
          <div className="text-center flex flex-col items-center gap-4">
            <span className="text-red-500 text-sm font-semibold tracking-widest uppercase">
              Testimonials
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Made for Your Japanese Journey.
            </h2>

            <p className="max-w-xl text-gray-400 text-sm md:text-base">
              A personal space to collect, practice, and grow your Japanese
              knowledge.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => {
            const directions = ["left", "up", "right"];

            return (
              <Reveal
                key={item.initials}
                direction={directions[index]}
                delay={index * 0.2}
              >
                <div
                  className="group relative overflow-hidden rounded-xl
        border border-white/10 bg-[#171717] p-7
        transition-all duration-300
        hover:border-red-500/60
        hover:-translate-y-2
        hover:shadow-xl hover:shadow-red-500/10"
                >
                  <div className="flex gap-1 text-red-500 mb-6">
                    {"★★★★★".split("").map((star, i) => (
                      <span key={i}>{star}</span>
                    ))}
                  </div>

                  {/* Message */}
                  <p className="text-gray-300 leading-relaxed text-sm mb-8">
                    "{item.message}"
                  </p>

                  {/* User Info */}
                  <div className="flex items-center gap-3 mt-auto">
                    <div
                      className="w-11 h-11 rounded-full bg-red-500/10
                  border border-red-500/30 flex items-center
                  justify-center text-red-500 font-semibold"
                    >
                      {item.initials}
                    </div>

                    <div>
                      <h3 className="text-white font-semibold text-sm">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-xs">{item.role}</p>
                    </div>
                  </div>

                  {/* Decorative Number */}
                  <span
                    className="absolute top-5 right-6 text-white/[0.04]
                text-6xl font-bold pointer-events-none"
                  >
                    0{index + 1}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
