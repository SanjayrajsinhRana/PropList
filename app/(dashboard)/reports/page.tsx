import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Reports",
  description: "Generate KPI and compliance reports.",
};

const templates = [
  "NC Summary",
  "Audit Summary",
  "Incident Trend",
  "Training Compliance",
  "Supplier Scorecard",
];

export default function ReportsPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Reports"
        description="Build PDF or CSV exports from quality, EHS, and compliance datasets."
      />
      <Card>
        <CardHeader>
          <CardTitle>Report templates</CardTitle>
          <CardDescription>Select a template and generate report output.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {templates.map((template) => (
            <div key={template} className="flex items-center justify-between rounded-md border border-border px-3 py-2">
              <span className="text-sm">{template}</span>
              <Button size="sm" variant="outline">Generate</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
