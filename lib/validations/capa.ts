import { z } from "zod";
import { BaseRecordSchema, PrioritySchema } from "./common";

export const CapaSchema = BaseRecordSchema.extend({
  actionType: z.enum(["corrective", "preventive"]),
  priority: PrioritySchema.default("medium"),
  dueDate: z.string().optional(),
  verificationRequired: z.boolean().default(true),
});

export type CapaInput = z.infer<typeof CapaSchema>;
