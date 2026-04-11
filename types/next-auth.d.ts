
import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      username: string;
      pterodactyl_id: number | null;
      role: string;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    username: string;
    pterodactyl_id: number | null;
    role: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    username: string;
    pterodactyl_id: number | null;
    role: string;
  }
}
