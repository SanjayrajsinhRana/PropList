import { z } from "zod";

export const SupplierSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(5),
  code: z.string().min(2),
  contactEmail: z.email(),
  status: z.enum(["active", "probation", "suspended", "inactive"]).default("active"),
});

export type SupplierInput = z.infer<typeof SupplierSchema>;
