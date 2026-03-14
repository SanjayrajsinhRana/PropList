"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { AuditSchema } from "@/lib/validations/audits";

export function AuditForm() {
  return (
    <RecordFormShell
      schema={AuditSchema}
      defaultValues={{
        title: "",
        description: "",
        status: "draft",
        auditType: "internal",
        standard: "ISO 9001",
        plannedStartDate: "",
        plannedEndDate: "",
      }}
      fields={[
        { name: "title", label: "Title" },
        { name: "description", label: "Scope", type: "textarea" },
        {
          name: "auditType",
          label: "Audit type",
          type: "select",
          options: [
            { label: "Internal", value: "internal" },
            { label: "External", value: "external" },
            { label: "Supplier", value: "supplier" },
            { label: "Regulatory", value: "regulatory" },
          ],
        },
        { name: "standard", label: "Standard" },
        { name: "plannedStartDate", label: "Planned start", type: "date" },
        { name: "plannedEndDate", label: "Planned end", type: "date" },
      ]}
      submitLabel="Create audit"
    />
  );
}
