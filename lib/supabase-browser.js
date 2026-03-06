import { createBrowserClient } from "@supabase/auth-helpers-nextjs";

// Dedicated browser Supabase client — syncs auth tokens to cookies
// so that middleware (createServerClient) can read the session
export const supabaseBrowser = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
);
