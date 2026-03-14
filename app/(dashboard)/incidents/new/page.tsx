import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IncidentForm } from "@/components/forms/incident-form";

export const metadata: Metadata = {
  title: "New Incident",
  description: "Create a new incidents record.",
};

export default function NewIncidentsPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Incident" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Incidents form</CardTitle>
        </CardHeader>
        <CardContent>
          <IncidentForm />
        </CardContent>
      </Card>
    </div>
  );
}
