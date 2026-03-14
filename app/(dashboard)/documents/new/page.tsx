import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DocumentForm } from "@/components/forms/document-form";

export const metadata: Metadata = {
  title: "New Document",
  description: "Create a new documents record.",
};

export default function NewDocumentsPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Document" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Documents form</CardTitle>
        </CardHeader>
        <CardContent>
          <DocumentForm />
        </CardContent>
      </Card>
    </div>
  );
}
