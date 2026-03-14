import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Incidents",
  description: "Manage Incidents records in SmartQMS.",
};

export default function IncidentsListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Incidents"
        description="Track, filter, and action incidents records across your organization."
        primaryAction={{ href: "/incidents/new", label: "New Incident" }}
      />
      <EntityListPanel entity="incidents" />
    </div>
  );
}
