"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import type { ColumnDef } from "@tanstack/react-table";

export function EntityPageHeader({
  title,
  description,
  primaryAction,
}: {
  title: string;
  description: string;
  primaryAction?: { href: string; label: string };
}) {
  return (
    <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-end">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {primaryAction ? (
        <Button asChild>
          <Link href={primaryAction.href}>{primaryAction.label}</Link>
        </Button>
      ) : null}
    </div>
  );
}

type RecordRow = {
  id: string;
  title: string;
  owner: string;
  status: string;
};

const defaultColumns: ColumnDef<RecordRow>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => <span className="font-mono text-xs">{row.original.id}</span>,
  },
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => row.original.title,
  },
  {
    accessorKey: "owner",
    header: "Owner",
    cell: ({ row }) => row.original.owner,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row }) => (
      <Link className="text-primary hover:underline" href={`./${row.original.id}`}>
        Open
      </Link>
    ),
  },
];

export function EntityListPanel({
  entity,
  rows,
}: {
  entity: string;
  rows?: RecordRow[];
}) {
  const data =
    rows ??
    [
      { id: `${entity.toUpperCase()}-0001`, title: `Sample ${entity} record`, owner: "Alex Rivera", status: "open" },
      { id: `${entity.toUpperCase()}-0002`, title: `Review pending item`, owner: "Rina Shah", status: "pending_review" },
      { id: `${entity.toUpperCase()}-0003`, title: `Closed item`, owner: "Chen Li", status: "closed" },
    ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{entity} registry</CardTitle>
        <CardDescription>Use filters and sorting to manage records at site and org level.</CardDescription>
      </CardHeader>
      <CardContent>
        <DataTable columns={defaultColumns} data={data} />
      </CardContent>
    </Card>
  );
}

export function EntityDetailPanel({
  title,
  id,
  description,
}: {
  title: string;
  id: string;
  description: string;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            <span className="font-medium">Record ID:</span> {id}
          </p>
          <p>
            This detail page is wired for timeline, workflow actions, comments, and attachments modules.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Metadata</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <StatusBadge status="in_progress" />
          <p className="text-muted-foreground">Owner: Quality Manager</p>
          <p className="text-muted-foreground">Due date: 2026-04-30</p>
        </CardContent>
      </Card>
    </div>
  );
}
