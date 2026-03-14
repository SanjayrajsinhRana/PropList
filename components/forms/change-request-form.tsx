"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { ChangeRequestSchema } from "@/lib/validations/changes";

export function ChangeRequestForm() {
  return (
    <RecordFormShell
      schema={ChangeRequestSchema}
      defaultValues={{
        title: "",
        description: "",
        status: "draft",
        changeType: "process",
        reason: "",
        priority: "medium",
        targetDate: "",
      }}
      fields={[
        { name: "title", label: "Change title" },
        { name: "description", label: "Description", type: "textarea" },
        {
          name: "changeType",
          label: "Change type",
          type: "select",
          options: [
            { label: "Process", value: "process" },
            { label: "Product", value: "product" },
            { label: "Document", value: "document" },
            { label: "Equipment", value: "equipment" },
            { label: "Material", value: "material" },
            { label: "Personnel", value: "personnel" },
            { label: "Other", value: "other" },
          ],
        },
        { name: "reason", label: "Reason", type: "textarea" },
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
        { name: "targetDate", label: "Target date", type: "date" },
      ]}
      submitLabel="Create change request"
    />
  );
}
