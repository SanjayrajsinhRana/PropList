import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NcForm } from "@/components/forms/nc-form";

export const metadata: Metadata = {
  title: "New Nonconformance",
  description: "Create a new nonconformances record.",
};

export default function NewNonconformancesPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Nonconformance" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Nonconformances form</CardTitle>
        </CardHeader>
        <CardContent>
          <NcForm />
        </CardContent>
      </Card>
    </div>
  );
}
