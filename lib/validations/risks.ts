import { z } from "zod";
import { BaseRecordSchema } from "./common";

export const RiskSchema = BaseRecordSchema.extend({
  category: z.string().min(2),
  inherentLikelihood: z.enum(["almost_certain", "likely", "possible", "unlikely", "rare"]),
  inherentSeverity: z.enum(["catastrophic", "critical", "major", "minor", "negligible"]),
  residualLikelihood: z.enum(["almost_certain", "likely", "possible", "unlikely", "rare"]),
  residualSeverity: z.enum(["catastrophic", "critical", "major", "minor", "negligible"]),
});

export type RiskInput = z.infer<typeof RiskSchema>;
