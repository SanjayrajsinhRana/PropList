"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export type RecordListItem = {
  id: string;
  title: string;
  status: string;
  created_at: string;
};

export function useRecordList(table: string) {
  return useQuery({
    queryKey: ["records", table],
    queryFn: async (): Promise<RecordListItem[]> => {
      const supabase = createClient();
      const { data, error } = await supabase.from(table).select("id,title,status,created_at").limit(25);

      if (error) {
        throw error;
      }

      const rows = (data ?? []) as Partial<RecordListItem>[];
      return rows.map((row) => ({
        id: row.id ?? "",
        title: row.title ?? "Untitled",
        status: row.status ?? "draft",
        created_at: row.created_at ?? new Date().toISOString(),
      }));
    },
  });
}
