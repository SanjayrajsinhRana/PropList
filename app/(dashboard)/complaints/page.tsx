import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Complaints",
  description: "Manage Complaints records in SmartQMS.",
};

export default function ComplaintsListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Complaints"
        description="Track, filter, and action complaints records across your organization."
        primaryAction={{ href: "/complaints/new", label: "New Complaint" }}
      />
      <EntityListPanel entity="complaints" />
    </div>
  );
}
