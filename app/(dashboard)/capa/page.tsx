import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "CAPA",
  description: "Manage CAPA records in SmartQMS.",
};

export default function CAPAListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="CAPA"
        description="Track, filter, and action capa records across your organization."
        primaryAction={{ href: "/capa/new", label: "New CAPA" }}
      />
      <EntityListPanel entity="capa" />
    </div>
  );
}
