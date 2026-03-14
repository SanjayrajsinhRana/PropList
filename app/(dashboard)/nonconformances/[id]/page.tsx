import type { Metadata } from "next";
import { EntityDetailPanel, EntityPageHeader } from "@/components/shared/entity-page-shell";
import { ActivityTimeline } from "@/components/shared/activity-timeline";
import { AttachmentList } from "@/components/shared/attachment-list";
import { CommentThread } from "@/components/shared/comment-thread";

export const metadata: Metadata = {
  title: "Nonconformances Detail",
  description: "Detailed nonconformances record view.",
};

export default async function NonconformancesDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="space-y-4">
      <EntityPageHeader title="Nonconformances Detail" description="Review status, workflow, and collaboration context." />
      <EntityDetailPanel
        title="Nonconformances record"
        id={id}
        description="This view combines workflow state, activity, and attachments for rapid decision-making."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <ActivityTimeline
          items={[
            { id: "1", label: "Record created", by: "System", when: "2d ago" },
            { id: "2", label: "Assigned to reviewer", by: "Quality Manager", when: "1d ago" },
          ]}
        />
        <AttachmentList
          items={[
            { id: "1", name: "evidence.pdf", size: "1.2 MB" },
            { id: "2", name: "photo.jpg", size: "620 KB" },
          ]}
        />
      </div>
      <CommentThread
        initialComments={[
          { id: "1", author: "A. Rivera", content: "Please include supplier batch details.", at: "1h ago" },
        ]}
      />
    </div>
  );
}
