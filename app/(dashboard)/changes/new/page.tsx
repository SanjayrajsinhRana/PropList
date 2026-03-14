import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChangeRequestForm } from "@/components/forms/change-request-form";

export const metadata: Metadata = {
  title: "New Change Request",
  description: "Create a new change requests record.",
};

export default function NewChangeRequestsPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Change Request" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Change Requests form</CardTitle>
        </CardHeader>
        <CardContent>
          <ChangeRequestForm />
        </CardContent>
      </Card>
    </div>
  );
}
