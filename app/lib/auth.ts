import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Discord from "next-auth/providers/discord";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "@/app/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  debug: true,

  adapter: PrismaAdapter(prisma),

  providers: [
    Google({
      allowDangerousEmailAccountLinking: true,
    }),
    Discord({
      issuer: "https://discord.com",
      allowDangerousEmailAccountLinking: true,
    }),
  ],

  session: {
    strategy: "database",
  },

  callbacks: {
    async signIn({ user, account, profile }) {
      console.log("OAUTH SIGN IN", {
        provider: account?.provider,
        providerAccountId: account?.providerAccountId,
        email: user?.email,
        emailVerified: profile?.email_verified,
        discordVerified: profile?.verified,
      });

      return true;
    },

    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        session.user.role = user.role;
      }

      return session;
    },
  },
});
