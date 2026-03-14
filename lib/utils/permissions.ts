import { z } from "zod";

export const UserRoleSchema = z.enum([
  "super_admin",
  "org_admin",
  "site_admin",
  "quality_manager",
  "ehs_manager",
  "auditor",
  "inspector",
  "operator",
  "viewer",
]);

export type UserRole = z.infer<typeof UserRoleSchema>;

const MATRIX: Record<UserRole, string[]> = {
  super_admin: ["*"],
  org_admin: ["org:manage", "users:manage", "records:write", "reports:view"],
  site_admin: ["site:manage", "records:write", "reports:view"],
  quality_manager: ["quality:manage", "records:write", "reports:view"],
  ehs_manager: ["ehs:manage", "records:write", "reports:view"],
  auditor: ["audits:manage", "records:read", "reports:view"],
  inspector: ["inspections:run", "records:read"],
  operator: ["records:create", "dashboards:view"],
  viewer: ["dashboards:view"],
};

export function hasPermission(role: UserRole, permission: string): boolean {
  const permissions = MATRIX[role] ?? [];
  return permissions.includes("*") || permissions.includes(permission);
}
