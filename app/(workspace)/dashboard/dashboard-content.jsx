import { signOut } from "@/app/lib/auth";

export default function DashboardContent({ user }) {
  const name = user?.name || "User";
  const initial = name.charAt(0).toUpperCase();

  return (
    <section>
      <h1> Welcome, {user.name || "User"}</h1>

      {user?.image ? (
        <img src={user.image} alt="Profile Picture" width={80} height={80} />
      ) : (
        <div className="h-8 w-8">{initial}</div>
      )}

      <p>Email: {user.email}</p>
      <p>Role: {user.role || "USER"}</p>

      <form
        action={async () => {
          "use server";
          await signOut({ redirect: "/login" });
        }}
      >
        <button type="submit">Sign out</button>
      </form>
    </section>
  );
}
