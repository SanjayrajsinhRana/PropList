import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Audits",
  description: "Manage Audits records in SmartQMS.",
};

export default function AuditsListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Audits"
        description="Track, filter, and action audits records across your organization."
        primaryAction={{ href: "/audits/new", label: "New Audit" }}
      />
      <EntityListPanel entity="audits" />
    </div>
  );
}
