import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sites",
  description: "Manage facilities and site-level settings.",
};

export default function SettingsSitesPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="Sites" description="Configure multi-site footprint, local timezones, and active flags." />
      <Card>
        <CardHeader><CardTitle>Site configuration</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          <div className="rounded-md border border-border px-3 py-2 text-sm">Main Plant (MP01) — Austin, TX</div>
          <Button size="sm">Add site</Button>
        </CardContent>
      </Card>
    </div>
  );
}
