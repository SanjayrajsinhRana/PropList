import { z } from "zod";
import { BaseRecordSchema } from "./common";

export const AuditSchema = BaseRecordSchema.extend({
  auditType: z.enum(["internal", "external", "supplier", "regulatory", "surveillance"]),
  standard: z.string().min(2),
  plannedStartDate: z.string().optional(),
  plannedEndDate: z.string().optional(),
});

export type AuditInput = z.infer<typeof AuditSchema>;
