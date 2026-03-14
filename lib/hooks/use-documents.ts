"use client";

import { useRecordList } from "@/lib/hooks/use-record-list";

export function useDocuments() {
  return useRecordList("documents");
}
