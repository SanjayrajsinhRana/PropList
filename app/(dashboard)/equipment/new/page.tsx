import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EquipmentForm } from "@/components/forms/equipment-form";

export const metadata: Metadata = {
  title: "New Equipment",
  description: "Create a new equipment record.",
};

export default function NewEquipmentPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Equipment" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Equipment form</CardTitle>
        </CardHeader>
        <CardContent>
          <EquipmentForm />
        </CardContent>
      </Card>
    </div>
  );
}
