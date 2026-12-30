import { auth } from "@/app/lib/auth.ts";
import { redirect } from "next/navigation";
import { getDashboardPath } from "@/app/lib/redirect-by-role.ts";

export default async function AuthRedirect() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  redirect(getDashboardPath(session.user.role));
}
