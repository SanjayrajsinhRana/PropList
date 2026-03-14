"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { NonConformanceSchema } from "@/lib/validations/nonconformances";

export function NcForm() {
  return (
    <RecordFormShell
      schema={NonConformanceSchema}
      defaultValues={{
        title: "",
        description: "",
        status: "open",
        source: "audit",
        priority: "medium",
        severity: "major",
        dueDate: "",
      }}
      fields={[
        { name: "title", label: "Title" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "source", label: "Source" },
        {
          name: "priority",
          label: "Priority",
          type: "select",
          options: [
            { label: "Critical", value: "critical" },
            { label: "High", value: "high" },
            { label: "Medium", value: "medium" },
            { label: "Low", value: "low" },
          ],
        },
        { name: "dueDate", label: "Due date", type: "date" },
      ]}
      submitLabel="Create non-conformance"
    />
  );
}
