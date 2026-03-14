import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RiskForm } from "@/components/forms/risk-form";

export const metadata: Metadata = {
  title: "New Risk",
  description: "Create a new risks record.",
};

export default function NewRisksPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Risk" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Risks form</CardTitle>
        </CardHeader>
        <CardContent>
          <RiskForm />
        </CardContent>
      </Card>
    </div>
  );
}
