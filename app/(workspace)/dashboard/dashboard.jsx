import { auth } from "@/app/lib/auth.ts";
import { redirect } from "next/navigation";
import DashboardContent from "@/app/(workspace)/dashboard/dashboard-content.jsx";

export async function Dashboard() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return <DashboardContent user={session.user} />;
}
