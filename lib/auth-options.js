import { createClient } from "@supabase/supabase-js";
import CredentialsProvider from "next-auth/providers/credentials";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Email and password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (process.env.NEXT_PUBLIC_AUTH_PROVIDER !== "nextauth") return null;
        if (!process.env.NEXTAUTH_SECRET) throw new Error("NEXTAUTH_SECRET is required");
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password;
        if (!email || !password) return null;

        const authClient = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
          { auth: { persistSession: false, autoRefreshToken: false } }
        );
        const { data, error } = await authClient.auth.signInWithPassword({ email, password });
        if (error || !data.user) return null;

        const { data: profile, error: profileError } = await supabaseAdmin
          .from("profiles")
          .select("id, email, full_name, role")
          .eq("id", data.user.id)
          .single();
        if (profileError || !profile) return null;

        return {
          id: data.user.id,
          email: data.user.email,
          name: profile.full_name || data.user.email,
          role: profile.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub;
        session.user.role = token.role;
      }
      return session;
    },
  },
  pages: { signIn: "/login" },
};
