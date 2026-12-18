"use client";

import { SessionProvider } from "next-auth/react";

export default function Providers({ children }) {
  if (process.env.NEXT_PUBLIC_AUTH_PROVIDER !== "nextauth") return children;
  return <SessionProvider>{children}</SessionProvider>;
}
