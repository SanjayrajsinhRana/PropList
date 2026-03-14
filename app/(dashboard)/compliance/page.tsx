import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Compliance Calendar",
  description: "Track obligations and deadlines.",
};

const upcoming = [
  { title: "OSHA training refresh", due: "2026-04-02", status: "pending" },
  { title: "Waste manifest filing", due: "2026-04-05", status: "in_progress" },
  { title: "Emergency drill", due: "2026-04-12", status: "pending" },
];

export default function CompliancePage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader
        title="Compliance Calendar"
        description="Central view for recurring obligations, regulatory deadlines, and completion status."
      />
      <Card>
        <CardHeader>
          <CardTitle>Next 30 days</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {upcoming.map((item) => (
              <li key={item.title} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
                <span>{item.title}</span>
                <span className="text-xs text-muted-foreground">Due {item.due}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
