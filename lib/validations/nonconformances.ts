import { z } from "zod";
import { BaseRecordSchema, PrioritySchema } from "./common";

export const NonConformanceSchema = BaseRecordSchema.extend({
  source: z.string().min(2),
  priority: PrioritySchema.default("medium"),
  severity: z.enum(["catastrophic", "critical", "major", "minor", "negligible"]).optional(),
  dueDate: z.string().optional(),
});

export type NonConformanceInput = z.infer<typeof NonConformanceSchema>;
