import type { Metadata } from "next";
import Link from "next/link";
import { OrgSettingsForm } from "@/components/forms/org-settings-form";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Settings",
  description: "Organization and system settings.",
};

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="Settings" description="Manage organization profile, users, sites, workflows, and notifications." />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Organization profile</CardTitle>
          </CardHeader>
          <CardContent>
            <OrgSettingsForm />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <Link href="/settings/users" className="block text-primary hover:underline">User management</Link>
            <Link href="/settings/sites" className="block text-primary hover:underline">Site configuration</Link>
            <Link href="/settings/workflows" className="block text-primary hover:underline">Workflow builder</Link>
            <Link href="/settings/notifications" className="block text-primary hover:underline">Notification preferences</Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
