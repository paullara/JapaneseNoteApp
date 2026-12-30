import UserProfile from "@/app/(workspace)/user-profile";

export default function Header({ user }) {
  return (
    <header className="w-full h-14 flex justify-end items-center px-6">
      <UserProfile user={user} />
    </header>
  );
}
