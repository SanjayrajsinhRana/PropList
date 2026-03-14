import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Suppliers",
  description: "Manage Suppliers records in SmartQMS.",
};

export default function SuppliersListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Suppliers"
        description="Track, filter, and action suppliers records across your organization."
        primaryAction={{ href: "/suppliers/new", label: "New Supplier" }}
      />
      <EntityListPanel entity="suppliers" />
    </div>
  );
}
