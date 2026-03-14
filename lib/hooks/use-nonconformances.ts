"use client";

import { useRecordList } from "@/lib/hooks/use-record-list";

export function useNonconformances() {
  return useRecordList("nonconformances");
}
