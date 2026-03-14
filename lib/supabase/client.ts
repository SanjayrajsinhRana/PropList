import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/lib/types/database";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

export function createClient() {
  const { anonKey, url } = getSupabasePublicEnv();

  return createBrowserClient<Database>(url, anonKey);
}
