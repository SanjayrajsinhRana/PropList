import { z } from "zod";
import { BaseRecordSchema } from "./common";

export const IncidentSchema = BaseRecordSchema.extend({
  incidentType: z.enum(["injury", "near_miss", "property_damage", "environmental", "security", "other"]),
  incidentDate: z.string().min(1),
  severity: z.enum(["catastrophic", "critical", "major", "minor", "negligible"]).optional(),
});

export type IncidentInput = z.infer<typeof IncidentSchema>;
