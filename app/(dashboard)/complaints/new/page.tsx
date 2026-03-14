import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ComplaintForm } from "@/components/forms/complaint-form";

export const metadata: Metadata = {
  title: "New Complaint",
  description: "Create a new complaints record.",
};

export default function NewComplaintsPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Complaint" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Complaints form</CardTitle>
        </CardHeader>
        <CardContent>
          <ComplaintForm />
        </CardContent>
      </Card>
    </div>
  );
}
