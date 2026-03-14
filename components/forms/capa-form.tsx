"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { CapaSchema } from "@/lib/validations/capa";

export function CapaForm() {
  return (
    <RecordFormShell
      schema={CapaSchema}
      defaultValues={{
        title: "",
        description: "",
        status: "open",
        actionType: "corrective",
        priority: "medium",
        dueDate: "",
        verificationRequired: true,
      }}
      fields={[
        { name: "title", label: "Title" },
        { name: "description", label: "Description", type: "textarea" },
        {
          name: "actionType",
          label: "Action type",
          type: "select",
          options: [
            { label: "Corrective", value: "corrective" },
            { label: "Preventive", value: "preventive" },
          ],
        },
        { name: "priority", label: "Priority", type: "select", options: [{ label: "Critical", value: "critical" }, { label: "High", value: "high" }, { label: "Medium", value: "medium" }, { label: "Low", value: "low" }] },
        { name: "dueDate", label: "Due date", type: "date" },
      ]}
      submitLabel="Create CAPA"
    />
  );
}
