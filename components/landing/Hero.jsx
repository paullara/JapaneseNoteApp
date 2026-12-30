import Image from "next/image";
import Reveal from "@/components/landing/Reveal";

export default function Hero() {
  return (
    <main className="min-h-screen w-full bg-[#171717] flex items-center lg:px-20">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* LEFT CONTENT */}

        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Reveal direction="down">
            <span className="mb-5 px-4 py-2 rounded-full bg-red-500/10 text-red-500 text-sm font-semibold border border-red-500/20">
              Your Japanese learning companion
            </span>
          </Reveal>

          <Reveal direction="down" delay={0.3}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Learn Japanese,
              <span className="text-red-500"> your way.</span>
            </h1>
          </Reveal>

          <Reveal direction="left" duration={0.4}>
            <p className="mt-6 text-gray-400 text-base md:text-lg leading-relaxed max-w-lg">
              Save new vocabulary, organize grammar notes, and practice everyday
              conversations. Everything you learn, all in one place.
            </p>
          </Reveal>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Reveal direction="up" delay={0.5}>
              <button className="px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold">
                Get Started
              </button>
            </Reveal>

            <Reveal direction="up" delay={0.6}>
              <button className="px-7 py-3.5 border border-white/10 text-gray-300 rounded-xl font-semibold">
                Explore Features
              </button>
            </Reveal>
          </div>
        </div>

        {/* RIGHT IMAGES */}

        <div className="grid grid-cols-2 gap-4">
          <Reveal direction="down" delay={0.3}>
            <Image
              src="/1.jpg"
              alt="Japanese scenery"
              width={400}
              height={400}
              className="rounded-2xl object-cover w-full h-64"
              priority
            />
          </Reveal>

          <Reveal direction="right" delay={0.4}>
            <Image
              src="/2.jpg"
              alt="Japanese culture"
              width={400}
              height={400}
              className="rounded-2xl object-cover w-full h-64"
              priority
            />
          </Reveal>
          <Reveal direction="up" delay={0.5} className="col-span-2">
            <Image
              src="/3.jpg"
              alt="Japanese landscape"
              width={800}
              height={400}
              className="rounded-2xl object-cover w-full h-64"
            />
          </Reveal>
        </div>
      </div>
    </main>
  );
}
