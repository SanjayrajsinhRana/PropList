import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Notification Preferences",
  description: "Configure in-app and email notification channels.",
};

const preferences = [
  "Assignments",
  "Approvals",
  "Overdue items",
  "Mentions",
  "Daily digest",
];

export default function SettingsNotificationsPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="Notification preferences" description="Control delivery channel and notification frequency by type." />
      <Card>
        <CardHeader><CardTitle>Channel settings</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {preferences.map((item) => (
            <label key={item} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
              <span>{item}</span>
              <input type="checkbox" defaultChecked className="h-4 w-4" />
            </label>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
