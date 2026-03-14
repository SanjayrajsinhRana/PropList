import type { Metadata } from "next";
import { EntityPageHeader } from "@/components/shared/entity-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrainingCourseForm } from "@/components/forms/training-course-form";

export const metadata: Metadata = {
  title: "New Training",
  description: "Create a new training record.",
};

export default function NewTrainingPage() {
  return (
    <div className="space-y-4">
      <EntityPageHeader title="New Training" description="Capture required details and submit for workflow processing." />
      <Card>
        <CardHeader>
          <CardTitle>Training form</CardTitle>
        </CardHeader>
        <CardContent>
          <TrainingCourseForm />
        </CardContent>
      </Card>
    </div>
  );
}
