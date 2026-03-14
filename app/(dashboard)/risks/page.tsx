import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Risks",
  description: "Manage Risks records in SmartQMS.",
};

export default function RisksListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Risks"
        description="Track, filter, and action risks records across your organization."
        primaryAction={{ href: "/risks/new", label: "New Risk" }}
      />
      <EntityListPanel entity="risks" />
    </div>
  );
}
