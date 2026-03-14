"use client";

import { useRecordList } from "@/lib/hooks/use-record-list";

export function useAudits() {
  return useRecordList("audits");
}
