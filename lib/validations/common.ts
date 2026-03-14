import { z } from "zod";

export const RecordStatusSchema = z.enum([
  "draft",
  "open",
  "in_progress",
  "pending_review",
  "pending_approval",
  "approved",
  "rejected",
  "closed",
  "overdue",
  "cancelled",
]);

export const PrioritySchema = z.enum(["critical", "high", "medium", "low"]);

export const BaseRecordSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(8, "Description must be at least 8 characters"),
  status: RecordStatusSchema.default("draft"),
});
