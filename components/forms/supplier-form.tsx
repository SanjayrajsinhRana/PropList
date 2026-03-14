"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { SupplierSchema } from "@/lib/validations/suppliers";

export function SupplierForm() {
  return (
    <RecordFormShell
      schema={SupplierSchema}
      defaultValues={{
        title: "",
        description: "",
        code: "",
        contactEmail: "",
        status: "active",
      }}
      fields={[
        { name: "title", label: "Supplier name" },
        { name: "description", label: "Notes", type: "textarea" },
        { name: "code", label: "Supplier code" },
        { name: "contactEmail", label: "Contact email" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: [
            { label: "Active", value: "active" },
            { label: "Probation", value: "probation" },
            { label: "Suspended", value: "suspended" },
            { label: "Inactive", value: "inactive" },
          ],
        },
      ]}
      submitLabel="Create supplier"
    />
  );
}
