import { auth } from "@/app/lib/auth.ts";
import { redirect } from "next/navigation";
import ProfileAvatar from "@/components/profile/profile-avatar.jsx";

export default async function UserProfile() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;

  return (
    <div className="flex items-center gap-3">
      <ProfileAvatar image={user.image} name={user.name} email={user.email} />

      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-gray-900">
          {user.name || "User"}
        </p>
        <p className="truncate text-xs text-gray-500">{user.email}</p>
      </div>
    </div>
  );
}
