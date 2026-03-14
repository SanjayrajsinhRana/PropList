"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { TrainingCourseSchema } from "@/lib/validations/training";

export function TrainingCourseForm() {
  return (
    <RecordFormShell
      schema={TrainingCourseSchema}
      defaultValues={{
        title: "",
        description: "",
        category: "Quality",
        durationHours: 1,
        recurrenceMonths: 12,
      }}
      fields={[
        { name: "title", label: "Course title" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "category", label: "Category" },
        { name: "durationHours", label: "Duration (hours)", type: "number" },
        { name: "recurrenceMonths", label: "Recurrence (months)", type: "number" },
      ]}
      submitLabel="Create course"
    />
  );
}
