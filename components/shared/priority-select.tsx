"use client";

import { Label } from "@/components/ui/label";

type PrioritySelectProps = {
  id?: string;
  name?: string;
  defaultValue?: "critical" | "high" | "medium" | "low";
};

export function PrioritySelect({ id = "priority", name = "priority", defaultValue = "medium" }: PrioritySelectProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>Priority</Label>
      <select
        id={id}
        name={name}
        defaultValue={defaultValue}
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
      >
        <option value="critical">Critical</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
    </div>
  );
}
