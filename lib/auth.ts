import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/lib/firebase";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials");
        }

        const searchIdent = credentials.email.trim();
        console.log("DEBUG: Authorize attempt for:", searchIdent);

        // Try searching by email
        let snapshot = await db
          .collection("users")
          .where("email", "==", searchIdent.toLowerCase())
          .limit(1)
          .get();

        // If not found by email, try searching by username
        if (snapshot.empty) {
          console.log("DEBUG: Email not found, trying username:", searchIdent);
          snapshot = await db
            .collection("users")
            .where("username", "==", searchIdent)
            .limit(1)
            .get();
        }

        if (snapshot.empty) {
          console.log("DEBUG: No user found with credentials:", searchIdent);
          throw new Error("Invalid credentials");
        }

        const user = snapshot.docs[0].data();
        console.log("DEBUG: User found in DB:", user.email, "matched via", searchIdent);

        if (!user || !user.password) {
          throw new Error("Invalid credentials");
        }

        const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);

        if (!isPasswordCorrect) {
          console.log("DEBUG: Password mismatch for user:", user.email);
          throw new Error("Invalid credentials");
        }

        return {
          id: user.id || snapshot.docs[0].id,
          email: user.email,
          name: user.name,
          username: user.username,
          pterodactyl_id: user.pterodactyl_id,
          role: user.role || "USER",
        } as any;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id;
        token.username = user.username;
        token.pterodactyl_id = user.pterodactyl_id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }: any) {
      if (token) {
        session.user.id = token.id;
        session.user.username = token.username;
        session.user.pterodactyl_id = token.pterodactyl_id;
        session.user.role = token.role;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
