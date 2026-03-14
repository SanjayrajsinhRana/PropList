import { z } from "zod";
import { BaseRecordSchema } from "./common";

export const InspectionSchema = BaseRecordSchema.extend({
  inspectionNumber: z.string().min(3),
  scheduledDate: z.string().optional(),
  location: z.string().optional(),
});

export type InspectionInput = z.infer<typeof InspectionSchema>;
