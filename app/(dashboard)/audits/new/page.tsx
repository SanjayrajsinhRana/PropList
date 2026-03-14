import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AuditForm } from "@/components/forms/audit-form";

export const metadata: Metadata = {
  title: "New Audit",
  description: "Create a new audits record.",
};

export default function NewAuditsPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Audit" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Audits form</CardTitle>
        </CardHeader>
        <CardContent>
          <AuditForm />
        </CardContent>
      </Card>
    </div>
  );
}
