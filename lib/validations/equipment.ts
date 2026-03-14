import { z } from "zod";

export const EquipmentSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(5),
  assetCode: z.string().min(2),
  status: z.enum(["active", "maintenance", "calibration", "retired"]).default("active"),
  location: z.string().optional(),
});

export type EquipmentInput = z.infer<typeof EquipmentSchema>;
