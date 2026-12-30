import Link from "next/link";

export default function CTASection() {
  return (
    <section className="w-full px-6 py-24">
      <div className="relative max-w-6xl mx-auto overflow-hidden rounded-2xl bg-[#171717] px-8 text-center">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/20 rounded-full blur-[100px]">
          <div className="relative z-10 flex flex-col items-center gap-6">
            <span className="text-red-500 text-sm font-semibold tracking-wide uppercase">
              Start your Japanese journey
            </span>

            <h2 className="max-w-3xl text-4xl md:text-5xl font-bold text-white leading-tight">
              {" "}
              //parang si anna super tight::: Your Japanese journey starts with
              <span className="text-red-500">one word.</span>
            </h2>

            <p className="max-w-xl text-gray-400 text-sm md:text-base leading-relazed">
              Save what you learn. Understand grammar. Build sentences. Keep
              growing Japanese skills, one note at a time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-3">
              <Link
                href="/register"
                className="px-8 py-3 rounded-lg bg-red-600 text-white font-semibold transition-all duration-300 hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/30 hover:-translate-y-1"
              >
                Get Started
              </Link>

              <Link
                href="#features"
                className="px-8 py-3 rounded-lg bg-gray-600 border text-white font-semibold transition-all duration-300 hover:border-red-500 hover:text-red-500"
              >
                Explore Features
              </Link>

              <p className="text-gray-600 text-xs mt-4">
                学び続けよう — Keep Learning
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
