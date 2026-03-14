"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Step = {
  id: string;
  name: string;
};

export function WorkflowBuilder() {
  const [steps, setSteps] = useState<Step[]>([{ id: crypto.randomUUID(), name: "Draft review" }]);

  function addStep() {
    setSteps((current) => [...current, { id: crypto.randomUUID(), name: "New step" }]);
  }

  return (
    <div className="space-y-3 rounded-lg border border-border p-4">
      <h3 className="text-sm font-semibold">Workflow template steps</h3>
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center gap-2">
          <span className="w-6 text-xs text-muted-foreground">{index + 1}</span>
          <Input defaultValue={step.name} />
        </div>
      ))}
      <Button type="button" variant="outline" onClick={addStep}>
        Add step
      </Button>
    </div>
  );
}
