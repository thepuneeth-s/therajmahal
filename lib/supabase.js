import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key";

// Server-side Supabase client (for API routes)
// For browser components, use lib/supabase-browser.js instead
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export { supabase as default };
export const createSupabaseClient = () => supabase;
