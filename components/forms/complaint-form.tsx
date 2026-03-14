"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { ComplaintSchema } from "@/lib/validations/complaints";

export function ComplaintForm() {
  return (
    <RecordFormShell
      schema={ComplaintSchema}
      defaultValues={{
        title: "",
        description: "",
        status: "open",
        customerName: "",
        customerEmail: "",
        priority: "medium",
        dueDate: "",
      }}
      fields={[
        { name: "title", label: "Complaint title" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "customerName", label: "Customer name" },
        { name: "customerEmail", label: "Customer email" },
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
      submitLabel="Create complaint"
    />
  );
}
