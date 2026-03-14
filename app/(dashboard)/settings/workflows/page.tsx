import type { Metadata } from "next";
import { WorkflowBuilder } from "@/components/workflows/workflow-builder";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";

export const metadata: Metadata = {
  title: "Workflow Builder",
  description: "Configure approval workflows by entity type.",
};

export default function SettingsWorkflowsPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="Workflow templates" description="Define approver steps, SLAs, and escalation paths." />
      <WorkflowBuilder />
    </div>
  );
}
