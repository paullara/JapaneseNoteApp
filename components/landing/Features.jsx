import Reveal from "@/components/landing/Reveal";

export default function Features() {
  return (
    <section className="min-h-[90vh] w-full flex items-center p-8 lg:px-20 bg-[#171717]">
      <div className="max-w-8xl h-full w-full mx-auto flex flex-col items-start justify-between">
        <div className="w-full min-h-[220px] flex flex-col items-center justify-center text-center gap-4">
          <Reveal>
            <h1 className="text-red-500 text-lg font-semibold tracking-widest">
              WHAT CAN YOU DO WITH MORIJA
            </h1>

            <h1 className="text-3xl md:text-4xl text-white font-bold tracking-tight">
              Everyting you learn in one place.
            </h1>

            <p className="text-base md:text-xl text-gray-400 tracking-wide">
              Build your japanese knowledge one word, one sentence, and one
              lesson at a time.
            </p>
          </Reveal>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Vocabulary Card */}
          <Reveal direction="left">
            <div className="group relative isolate overflow-hidden rounded-xl border border-white/10 bg-[#202020] p-5 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-red-500/60 hover:shadow-xl hover:shadow-red-500/10">
              <div className="absolute -z-10 w-40 h-40 rounded-full bg-red-500 opacity-0 scale-0 transition-all duration-700 ease-out group-hover:scale-[5] group-hover:opacity-[0.06] group-hover:top-1/2 group-hover:left-1/2 group-hover:-translate-x-1/2 group-hover:-translate-y-1/2" />
              <span className="text-sm font-semibold text-red-500">
                01 / VOCABULARY
              </span>
              <h2 className="text-xl font-semibold text-white">
                Vocabulary Collection
              </h2>
              <p className="text-sm leading-7 text-gray-500">
                Save and organize Japanese vocabulary in your personal library.
                Keep Kanji, kana, romaji, meanings, and example sentences
                together so you can easily revisit what you've learned.
              </p>
              <div className="mt-auto pt-4 text-sm font-medium text-gray-500 transition-colors duration-300 group-hover:text-red-500">
                Build your vocabulary →g
              </div>
            </div>
          </Reveal>

          <Reveal direction="up">
            <div className="group relative isolate overflow-hiddent rounded-xl border border-white/10 bg-[#202020] p-5 flex flex-col gap-3 transition-all duration-300">
              <div className="absolute -z-10 w-40 h-40 rounded-full bg-red-500 opacity-0 scale-0 transition-all duration-700 ease-out group-hover:scale-[5] group-hover:opacity-[0.06] group-hover:top-1/2 group-hover:left-1/2 group-hover:-translate-x-1/2 group-hover:-translate-y-1/2" />
              <span className="text-sm font-semibold text-red-500">
                02 / GRAMMAR
              </span>

              <h2 className="text-xl font-semibold text-white">
                Grammar Collection
              </h2>

              <p className="text-sm leading-7 text-gray-500">
                Keep track of Japanese grammar patterns, particles, and
                conjuagations. Add your own explanations and examples to builda
                grammar reference you can study anytime.
              </p>

              <div className="mt-auto pt-4 text-sm font-medium text-gray-500 transition-colors duration-300 group-hover:text-red-500">
                Master Japanese grammar →
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="group relative isolate overflow-hiddent rounded-xl border border-white/10 bg-[#202020] p-5 flex flex-col gap-3 transition-all duration-300">
              <div className="absolute -z-10 w-40 h-40 rounded-full bg-red-500 opacity-0 scale-0 transition-all duration-700 ease-out group-hover:scale-[5] group-hover:opacity-[0.06] group-hover:top-1/2 group-hover:left-1/2 group-hover:-translate-x-1/2 group-hover:-translate-y-1/2" />
              <span className="text-sm font-semibold text-red-500">
                03 / PRACTICE
              </span>

              <h2 className="text-xl font-semibold text-white">
                Sentence Buider
              </h2>

              <p className="text-sm leading-7 text-gray-500">
                Put your vocabulary and grammar into practice. Create your own
                Japanese sentences using the words and grammar patterns you've
                collected along your learning journey.
              </p>

              <div className="mt-auto pt-4 text-sm font-medium text-gray-500 transition-colors duration-300 group-hover:text-red-500">
                Start building sentences →
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
