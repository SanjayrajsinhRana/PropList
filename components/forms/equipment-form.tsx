"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { EquipmentSchema } from "@/lib/validations/equipment";

export function EquipmentForm() {
  return (
    <RecordFormShell
      schema={EquipmentSchema}
      defaultValues={{
        title: "",
        description: "",
        assetCode: "",
        status: "active",
        location: "",
      }}
      fields={[
        { name: "title", label: "Equipment name" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "assetCode", label: "Asset code" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: [
            { label: "Active", value: "active" },
            { label: "Maintenance", value: "maintenance" },
            { label: "Calibration", value: "calibration" },
            { label: "Retired", value: "retired" },
          ],
        },
        { name: "location", label: "Location" },
      ]}
      submitLabel="Create equipment"
    />
  );
}
