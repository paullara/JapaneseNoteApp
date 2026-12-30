"use client";

export default function AuthLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#171717] px-6">
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        {/* Branding */}
        <h1 className="mb-10 text-3xl font-bold tracking-wide text-white">
          MORI<span className="text-red-500">J</span>A
        </h1>

        {/* Loading Animation */}
        <div className="relative mb-8 flex h-16 w-16 items-center justify-center">
          <div className="absolute h-16 w-16 animate-spin rounded-full border-[3px] border-neutral-800 border-t-red-500" />

          <div className="h-2 w-2 rounded-full bg-red-500" />
        </div>

        {/* Loading Text */}
        <h2 className="text-lg font-semibold text-white">
          Preparing your workspace
        </h2>

        <p className="mt-2 text-sm text-neutral-400">
          Please wait while we securely sign you in.
        </p>

        {/* Loading Indicator */}
        <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-neutral-800">
          <div className="h-full w-1/2 animate-[loading_1.5s_ease-in-out_infinite] rounded-full bg-red-500" />
        </div>

        <p className="mt-6 text-xs text-neutral-500">
          MORIJA · Your Japanese Learning Companion
        </p>
      </div>

      <style jsx>{`
        @keyframes loading {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>
    </main>
  );
}
