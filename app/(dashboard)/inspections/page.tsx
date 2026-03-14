import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Inspections",
  description: "Manage Inspections records in SmartQMS.",
};

export default function InspectionsListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Inspections"
        description="Track, filter, and action inspections records across your organization."
        primaryAction={{ href: "/inspections/new", label: "New Inspection" }}
      />
      <EntityListPanel entity="inspections" />
    </div>
  );
}
