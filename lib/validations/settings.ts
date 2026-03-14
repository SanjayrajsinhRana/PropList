import { z } from "zod";

export const OrgSettingsSchema = z.object({
  name: z.string().min(2),
  industry: z.string().min(2),
  timezone: z.string().min(2),
});

export const UserInviteSchema = z.object({
  email: z.email(),
  role: z.enum([
    "super_admin",
    "org_admin",
    "site_admin",
    "quality_manager",
    "ehs_manager",
    "auditor",
    "inspector",
    "operator",
    "viewer",
  ]),
});
