import type { Metadata } from "next";
import { EntityListPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Training",
  description: "Manage Training records in SmartQMS.",
};

export default function TrainingListPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Training"
        description="Track, filter, and action training records across your organization."
        primaryAction={{ href: "/training/new", label: "New Training" }}
      />
      <EntityListPanel entity="training" />
    </div>
  );
}
