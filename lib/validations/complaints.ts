import { z } from "zod";
import { BaseRecordSchema, PrioritySchema } from "./common";

export const ComplaintSchema = BaseRecordSchema.extend({
  customerName: z.string().min(2),
  customerEmail: z.email(),
  priority: PrioritySchema.default("medium"),
  dueDate: z.string().optional(),
});

export type ComplaintInput = z.infer<typeof ComplaintSchema>;
