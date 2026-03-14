"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("notifications")
        .select("id,title,message,is_read,created_at")
        .order("created_at", { ascending: false })
        .limit(20);

      if (error) {
        throw error;
      }

      return data ?? [];
    },
  });
}
