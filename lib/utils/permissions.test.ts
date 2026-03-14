import { describe, expect, it } from "vitest";
import { hasPermission } from "@/lib/utils/permissions";

describe("hasPermission", () => {
  it("grants wildcard permissions to super_admin", () => {
    expect(hasPermission("super_admin", "org:manage")).toBe(true);
    expect(hasPermission("super_admin", "anything:anywhere")).toBe(true);
  });

  it("returns false for missing permission", () => {
    expect(hasPermission("viewer", "users:manage")).toBe(false);
  });
});
