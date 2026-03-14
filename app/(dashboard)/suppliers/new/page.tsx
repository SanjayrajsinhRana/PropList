import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SupplierForm } from "@/components/forms/supplier-form";

export const metadata: Metadata = {
  title: "New Supplier",
  description: "Create a new suppliers record.",
};

export default function NewSuppliersPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Supplier" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Suppliers form</CardTitle>
        </CardHeader>
        <CardContent>
          <SupplierForm />
        </CardContent>
      </Card>
    </div>
  );
}
