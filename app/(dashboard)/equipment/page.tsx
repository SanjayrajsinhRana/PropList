import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Equipment",
  description: "Manage Equipment records in SmartQMS.",
};

export default function EquipmentListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Equipment"
        description="Track, filter, and action equipment records across your organization."
        primaryAction={{ href: "/equipment/new", label: "New Equipment" }}
      />
      <EntityListPanel entity="equipment" />
    </div>
  );
}
