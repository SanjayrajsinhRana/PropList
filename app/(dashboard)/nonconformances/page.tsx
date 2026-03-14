import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Nonconformances",
  description: "Manage Nonconformances records in SmartQMS.",
};

export default function NonconformancesListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Nonconformances"
        description="Track, filter, and action nonconformances records across your organization."
        primaryAction={{ href: "/nonconformances/new", label: "New Nonconformance" }}
      />
      <EntityListPanel entity="nonconformances" />
    </div>
  );
}
