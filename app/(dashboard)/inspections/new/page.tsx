import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InspectionForm } from "@/components/forms/inspection-form";

export const metadata: Metadata = {
  title: "New Inspection",
  description: "Create a new inspections record.",
};

export default function NewInspectionsPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Inspection" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Inspections form</CardTitle>
        </CardHeader>
        <CardContent>
          <InspectionForm />
        </CardContent>
      </Card>
    </div>
  );
}
