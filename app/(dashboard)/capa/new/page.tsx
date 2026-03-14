import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CapaForm } from "@/components/forms/capa-form";

export const metadata: Metadata = {
  title: "New CAPA",
  description: "Create a new capa record.",
};

export default function NewCAPAPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New CAPA" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>CAPA form</CardTitle>
        </CardHeader>
        <CardContent>
          <CapaForm />
        </CardContent>
      </Card>
    </div>
  );
}
