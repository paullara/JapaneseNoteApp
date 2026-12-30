import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";

import { auth } from "@/app/lib/auth";

import WorkspaceContent from "@/app/(workspace)/workspace-content";

async function WorkspaceHeader() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="w-full h-14 flex justify-end items-center px-6">
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-semibold">{user?.name ?? "User"}</p>

          <p className="text-xs text-gray-500">{user?.email}</p>
        </div>

        {user?.image && (
          <img
            src={user.image}
            alt="Profile"
            className="w-9 h-9 rounded-full object-cover"
          />
        )}
      </div>
    </header>
  );
}

export default function WorkspaceLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <aside className="fixed inset-y-0 left-0 w-48 border border-gray-200 rounded-lg bg-white p-5 ml-2 mt-2 mb-2">
        <Link
          href="/dashboard"
          className="mb-10 block text-xl font-bold flex items-center"
        >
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

          <p className="text-black text-lg tracking-wide">
            𝕸<span className="text-red-600">𝖔𝖗</span>𝖎𝖏
            <span className="text-red-600">𝖆</span>
          </p>
        </Link>

        <nav className="space-y-2">
          <Link href="/dashboard" className="block rounded-lg p-3">
            <h1 className="text-lg">Dashboard</h1>
          </Link>

          <Link href="/vocabulary" className="block rounded-lg p-3">
            Vocabulary
          </Link>

          <Link href="/grammar" className="block rounded-lg p-3">
            Grammar
          </Link>

          <Link href="/sentences" className="block rounded-lg p-3">
            Sentence Builder
          </Link>
        </nav>
      </aside>

      <div className="ml-48">
        {/* Session loading boundary */}
        <Suspense
          fallback={
            <header className="w-full h-14 flex justify-end items-center px-6">
              <div className="w-32 h-8 bg-gray-100 rounded-lg animate-pulse" />
            </header>
          }
        >
          <WorkspaceHeader />
        </Suspense>

        <main className="p-8">
          <Suspense fallback={<p>Loading workspace...</p>}>
            <WorkspaceContent>{children}</WorkspaceContent>
          </Suspense>
        </main>
      </div>
    </div>
  );
}
