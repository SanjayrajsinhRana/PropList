import { z } from "zod";
import { BaseRecordSchema } from "./common";

export const DocumentSchema = BaseRecordSchema.extend({
  docNumber: z.string().min(3),
  docType: z.enum(["sop", "work_instruction", "policy", "form", "template", "record", "specification", "manual", "other"]),
  reviewDate: z.string().optional(),
  tags: z.string().optional(),
});

export type DocumentInput = z.infer<typeof DocumentSchema>;
