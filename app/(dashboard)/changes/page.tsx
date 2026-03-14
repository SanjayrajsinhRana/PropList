import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Change Requests",
  description: "Manage Change Requests records in SmartQMS.",
};

export default function ChangeRequestsListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Change Requests"
        description="Track, filter, and action change requests records across your organization."
        primaryAction={{ href: "/changes/new", label: "New Change Request" }}
      />
      <EntityListPanel entity="changes" />
    </div>
  );
}
