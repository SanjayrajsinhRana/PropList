import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Documents",
  description: "Manage Documents records in SmartQMS.",
};

export default function DocumentsListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Documents"
        description="Track, filter, and action documents records across your organization."
        primaryAction={{ href: "/documents/new", label: "New Document" }}
      />
      <EntityListPanel entity="documents" />
    </div>
  );
}
