import { z } from "zod";
import { BaseRecordSchema, PrioritySchema } from "./common";

export const ChangeRequestSchema = BaseRecordSchema.extend({
  changeType: z.enum(["process", "product", "document", "equipment", "material", "personnel", "other"]),
  reason: z.string().min(3),
  priority: PrioritySchema.default("medium"),
  targetDate: z.string().optional(),
});

export type ChangeRequestInput = z.infer<typeof ChangeRequestSchema>;
