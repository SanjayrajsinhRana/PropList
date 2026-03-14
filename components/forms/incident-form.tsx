"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { IncidentSchema } from "@/lib/validations/incidents";

export function IncidentForm() {
  return (
    <RecordFormShell
      schema={IncidentSchema}
      defaultValues={{
        title: "",
        description: "",
        status: "open",
        incidentType: "near_miss",
        incidentDate: "",
        severity: "major",
      }}
      fields={[
        { name: "title", label: "Title" },
        { name: "description", label: "Description", type: "textarea" },
        {
          name: "incidentType",
          label: "Incident type",
          type: "select",
          options: [
            { label: "Near miss", value: "near_miss" },
            { label: "Injury", value: "injury" },
            { label: "Environmental", value: "environmental" },
            { label: "Security", value: "security" },
          ],
        },
        { name: "incidentDate", label: "Incident date", type: "date" },
      ]}
      submitLabel="Report incident"
    />
  );
}
