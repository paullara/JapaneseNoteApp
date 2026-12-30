import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full h-20 bg-[#171717] flex items-center justify-between px-6 md:px-12 lg:px-10 border-b border-white/5">
      {/* Logo and Brand */}
      <Link href="/" className="flex items-center gap-3">
        <div className="w-[45px] h-[45px] rounded-full overflow-hidden">
          <Image
            src="/morija.svg"
            alt="MORIJA Logo"
            width={40}
            height={40}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <p className="text-white font-md text-lg tracking-wide">
          𝕸<span className="text-red-600">𝖔𝖗</span>𝖎𝖏
          <span className="text-red-600">𝖆</span>
        </p>
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-5 md:gap-8">
        <Link
          href="/login"
          className="text-gray-300 text-sm md:text-base font-medium hover:text-red-500 transition-colors duration-200"
        >
          Sign in
        </Link>

        <Link
          href="/login"
          className="px-5 py-2.5 bg-red-600 text-white text-sm md:text-base font-medium rounded-lg hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-200"
        >
          Try now
        </Link>
      </div>
    </nav>
  );
}
