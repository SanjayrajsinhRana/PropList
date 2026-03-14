"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

type RealtimeHookOptions = {
  channel: string;
  table: string;
  onChange: () => void;
};

export function useRealtime({ channel, table, onChange }: RealtimeHookOptions) {
  useEffect(() => {
    const supabase = createClient();
    const subscription = supabase
      .channel(channel)
      .on("postgres_changes", { event: "*", schema: "public", table }, onChange)
      .subscribe();

    return () => {
      void supabase.removeChannel(subscription);
    };
  }, [channel, table, onChange]);
}
