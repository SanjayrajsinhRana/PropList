import type { Metadata } from "next";
import { UserInviteForm } from "@/components/forms/user-invite-form";
import { DataTable } from "@/components/shared/data-table";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ColumnDef } from "@tanstack/react-table";

export const metadata: Metadata = {
  title: "User Management",
  description: "Invite and administer users.",
};

type UserRow = { name: string; email: string; role: string; status: string };

const columns: ColumnDef<UserRow>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "role", header: "Role" },
  { accessorKey: "status", header: "Status" },
];

const data: UserRow[] = [
  { name: "Alex Rivera", email: "alex@acme.test", role: "org_admin", status: "active" },
  { name: "Rina Shah", email: "rina@acme.test", role: "quality_manager", status: "active" },
];

export default function SettingsUsersPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="User management" description="Invite users and maintain role assignments." />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Current users</CardTitle></CardHeader>
          <CardContent><DataTable columns={columns} data={data} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Invite user</CardTitle></CardHeader>
          <CardContent><UserInviteForm /></CardContent>
        </Card>
      </div>
    </div>
  );
}
