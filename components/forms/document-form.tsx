"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { DocumentSchema } from "@/lib/validations/documents";

export function DocumentForm() {
  return (
    <RecordFormShell
      schema={DocumentSchema}
      defaultValues={{
        title: "",
        description: "",
        status: "draft",
        docNumber: "",
        docType: "sop",
        reviewDate: "",
        tags: "",
      }}
      fields={[
        { name: "docNumber", label: "Document number" },
        { name: "title", label: "Title" },
        {
          name: "docType",
          label: "Document type",
          type: "select",
          options: [
            { label: "SOP", value: "sop" },
            { label: "Work Instruction", value: "work_instruction" },
            { label: "Policy", value: "policy" },
            { label: "Form", value: "form" },
          ],
        },
        { name: "description", label: "Description", type: "textarea" },
        { name: "reviewDate", label: "Review date", type: "date" },
        { name: "tags", label: "Tags (comma separated)" },
      ]}
      submitLabel="Create document"
    />
  );
}
