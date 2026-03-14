"use client";

import { RecordFormShell } from "@/components/forms/record-form-shell";
import { RiskSchema } from "@/lib/validations/risks";

const likelihood = [
  { label: "Almost certain", value: "almost_certain" },
  { label: "Likely", value: "likely" },
  { label: "Possible", value: "possible" },
  { label: "Unlikely", value: "unlikely" },
  { label: "Rare", value: "rare" },
];

const severity = [
  { label: "Catastrophic", value: "catastrophic" },
  { label: "Critical", value: "critical" },
  { label: "Major", value: "major" },
  { label: "Minor", value: "minor" },
  { label: "Negligible", value: "negligible" },
];

export function RiskForm() {
  return (
    <RecordFormShell
      schema={RiskSchema}
      defaultValues={{
        title: "",
        description: "",
        status: "open",
        category: "process",
        inherentLikelihood: "possible",
        inherentSeverity: "major",
        residualLikelihood: "unlikely",
        residualSeverity: "minor",
      }}
      fields={[
        { name: "title", label: "Risk title" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "category", label: "Category" },
        { name: "inherentLikelihood", label: "Inherent likelihood", type: "select", options: likelihood },
        { name: "inherentSeverity", label: "Inherent severity", type: "select", options: severity },
        { name: "residualLikelihood", label: "Residual likelihood", type: "select", options: likelihood },
        { name: "residualSeverity", label: "Residual severity", type: "select", options: severity },
      ]}
      submitLabel="Create risk"
    />
  );
}
