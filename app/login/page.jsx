"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen w-full bg-[#171717] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-3 mb-8">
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
          <p className="text-white text-xl tracking-wide">
            𝕸<span className="text-red-600">𝖔𝖗</span>𝖎𝖏
            <span className="text-red-600">𝖆</span>
          </p>
        </Link>

        {/* Login Card */}
        <div className="bg-[#202020] border border-white/10 rounded-2xl p-7 sm:p-9 shadow-xl">
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-white mb-2">
              Welcome back
            </h1>

            <p className="text-gray-400 text-sm">
              Continue your Japanese learning journey.
            </p>
          </div>

          {/* Email Form */}
          <form className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-300 font-medium">
                Email address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="w-full bg-[#171717] border border-white/10 rounded-lg px-4 py-3 text-white text-sm outline-none placeholder:text-gray-600 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-300 font-medium">
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="text-xs text-red-500 hover:text-red-400 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full bg-[#171717] border border-white/10 rounded-lg px-4 py-3 pr-16 text-white text-sm outline-none placeholder:text-gray-600 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* UI only - no authentication yet */}
            <button
              type="button"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium text-sm py-3 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-red-500/20"
            >
              Sign in
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-gray-500 text-xs">OR CONTINUE WITH</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Social Login */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() =>
                signIn("google", {
                  redirectTo: "/auth/redirect",
                  prompt: "select_account",
                })
              }
              className="w-full flex items-center justify-center gap-3 bg-[#171717] border border-white/10 hover:border-white/30 text-gray-200 text-sm font-medium py-3 rounded-lg transition-all duration-200"
            >
              <Image src="/google.svg" alt="Google" width={20} height={20} />
              Continue with Google
            </button>

            <button
              onClick={() =>
                signIn("discord", {
                  redirectTo: "/auth/redirect",
                })
              }
              className="w-full flex items-center justify-center gap-3 bg-[#171717] border border-white/10 hover:border-white/30 text-gray-200 text-sm font-medium py-3 rounded-lg transition-all duration-200"
            >
              <Image src="/discord.svg" alt="Discord" width={20} height={20} />
              Continue with Discord
            </button>
          </div>

          {/* Sign Up */}
          <p className="text-center text-gray-400 text-sm mt-8">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-red-500 hover:text-red-400 font-medium transition-colors"
            >
              Sign up
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-600 text-xs mt-8">
          学び続けよう。 — Keep learning.
        </p>
      </div>
    </main>
  );
}
