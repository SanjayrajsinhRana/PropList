"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { InspectionSchema } from "@/lib/validations/inspections";

export function InspectionForm() {
  return (
    <RecordFormShell
      schema={InspectionSchema}
      defaultValues={{
        title: "",
        description: "",
        status: "draft",
        inspectionNumber: "",
        scheduledDate: "",
        location: "",
      }}
      fields={[
        { name: "inspectionNumber", label: "Inspection number" },
        { name: "title", label: "Title" },
        { name: "description", label: "Checklist summary", type: "textarea" },
        { name: "location", label: "Location" },
        { name: "scheduledDate", label: "Scheduled date", type: "date" },
      ]}
      submitLabel="Create inspection"
    />
  );
}
