import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import DiscordProvider from "next-auth/providers/discord";
import bcrypt from "bcryptjs";
import { db } from "@/lib/firebase";

export const authOptions: AuthOptions = {
  providers: [
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID || "",
      clientSecret: process.env.DISCORD_CLIENT_SECRET || "",
    }),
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
        
        let snapshot = await db
          .collection("users")
          .where("email", "==", searchIdent.toLowerCase())
          .limit(1)
          .get();

        if (snapshot.empty) {
          snapshot = await db
            .collection("users")
            .where("username", "==", searchIdent)
            .limit(1)
            .get();
        }

        if (snapshot.empty) {
          throw new Error("Invalid credentials");
        }

        const user = snapshot.docs[0].data();

        if (!user || !user.password) {
          throw new Error("Invalid credentials");
        }

        const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);

        if (!isPasswordCorrect) {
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
    async signIn({ user, account, profile }: any) {
      if (account.provider === "discord") {
        const email = user.email.toLowerCase();
        const usersRef = db.collection("users");
        const snapshot = await usersRef.where("email", "==", email).limit(1).get();

        if (snapshot.empty) {
          // Auto-registration for Discord users
          const newUser = {
            id: user.id,
            email: email,
            name: user.name || profile.username,
            username: profile.username || user.name || email.split("@")[0],
            role: "USER",
            coins: 0,
            memory_limit: 2048,
            cpu_limit: 100,
            disk_limit: 10240,
            createdAt: new Date(),
          };
          await usersRef.doc(user.id).set(newUser);
        } else {
          // Update existing user with discord info if needed
          const existingUser = snapshot.docs[0].data();
          user.id = existingUser.id || snapshot.docs[0].id;
          user.role = existingUser.role || "USER";
          user.username = existingUser.username;
          user.pterodactyl_id = existingUser.pterodactyl_id;
        }
      }
      return true;
    },
    async jwt({ token, user, account }: any) {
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
