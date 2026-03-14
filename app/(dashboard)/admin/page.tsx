import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Admin",
  description: "Super-admin control plane.",
};

export default function AdminPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="Super admin" description="Cross-organization visibility, tenancy controls, and system health." />
      <Card>
        <CardHeader><CardTitle>Platform status</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>Organizations: 12</p>
          <p>Active users: 248</p>
          <p>Realtime channels: healthy</p>
        </CardContent>
      </Card>
    </div>
  );
}
