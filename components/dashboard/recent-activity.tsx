import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const events = [
  { id: "1", text: "NC-2026-0012 moved to pending review", at: "5m ago" },
  { id: "2", text: "CAPA-2026-004 assigned to Maria Chen", at: "22m ago" },
  { id: "3", text: "Incident INC-2026-005 closed", at: "1h ago" },
  { id: "4", text: "Document SOP-021 version 4 approved", at: "2h ago" },
];

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {events.map((event) => (
            <li key={event.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
              <span>{event.text}</span>
              <span className="text-xs text-muted-foreground">{event.at}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
