import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  status: string;
};

const TONE_BY_STATUS: Record<string, "success" | "warning" | "danger" | "muted" | "default"> = {
  approved: "success",
  closed: "success",
  in_progress: "default",
  open: "default",
  pending_review: "warning",
  pending_approval: "warning",
  rejected: "danger",
  overdue: "danger",
  draft: "muted",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const tone = TONE_BY_STATUS[status] ?? "muted";

  return (
    <Badge variant={tone} className={cn("font-semibold", status.includes("pending") && "tracking-wide") }>
      {status.replace(/_/g, " ")}
    </Badge>
  );
}
