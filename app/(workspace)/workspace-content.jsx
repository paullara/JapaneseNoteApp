import { auth } from "@/app/lib/auth.ts";
import { redirect } from "next/navigation";

export default async function WorkspaceContent({ children }) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return children;
}
