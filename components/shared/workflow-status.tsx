import { Badge } from "@/components/ui/badge";

type WorkflowStatusProps = {
  step: string;
  status: "active" | "completed" | "cancelled";
};

export function WorkflowStatus({ step, status }: WorkflowStatusProps) {
  return (
    <div className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
      <span className="font-medium">Current step: {step}</span>
      <Badge variant={status === "completed" ? "success" : status === "cancelled" ? "danger" : "default"}>
        {status}
      </Badge>
    </div>
  );
}
