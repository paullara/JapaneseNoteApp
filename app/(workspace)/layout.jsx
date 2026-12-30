import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import WorkspaceContent from "@/app/(workspace)/workspace-content";
import UserProfile from "@/app/(workspace)/user-profile";

export default async function WorkspaceLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <aside className="fixed inset-y-0 left-0 w-64 border-r bg-white p-6">
        <Link href="/dashboard" className="mb-10 block text-xl font-bold">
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

        <nav className="space-y-2">
          <Link href="/dashboard" className="block rounded-lg p-3">
            Dashboard
          </Link>
        </nav>
        <nav className="space-y-2">
          <Link href="/vocabulary" className="block rounded-lg p-3">
            Vocabulary
          </Link>
        </nav>
      </aside>

      <div className="ml-64">
        <header></header>

        <main className="p-8">
          <Suspense fallback={<p>Loading workspace</p>}>
            <WorkspaceContent>{children}</WorkspaceContent>
          </Suspense>
        </main>
      </div>
    </div>
  );
}
