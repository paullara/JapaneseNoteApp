import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-[#171717] border-t border-white/5 px-6 md:px-12 lg:px-20 py-10">
      <div className="max-w-8xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-[45px] h-[45px] rounded-full overflow-hidden">
                <Image
                  src="/morija.svg"
                  alt="MORIJA Logo"
                  width={45}
                  height={45}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-white text-lg tracking-wide">
                𝕸<span className="text-red-600">𝖔𝖗</span>𝖎𝖏
                <span className="text-red-600">𝖆</span>
              </p>
            </Link>

            <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
              Your personal space to learn, remember, and build your Japanese
              skills.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-white font-semibold text-sm">Explore</h3>
            <Link
              href="/"
              className="text-gray-400 text-sm hover:text-red-500 transition-colors"
            >
              Home
            </Link>

            <Link
              href="/login"
              className="text-gray-400 text-sm hover:text-red-500 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-xs">
            © 2026 Morija. All rights reserved.
          </p>
          <p className="text-red-500/80 text-sm tracking-wide">
            学び続けよう。
          </p>
        </div>
      </div>
    </footer>
  );
}
