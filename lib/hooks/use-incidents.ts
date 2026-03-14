"use client";

import { useRecordList } from "@/lib/hooks/use-record-list";

export function useIncidents() {
  return useRecordList("incidents");
}
