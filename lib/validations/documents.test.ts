import { describe, expect, it } from "vitest";
import { DocumentSchema } from "@/lib/validations/documents";

describe("DocumentSchema", () => {
  it("accepts valid payload", () => {
    const parsed = DocumentSchema.safeParse({
      title: "SOP for line clearance",
      description: "Detailed line clearance procedure for shift handover.",
      status: "draft",
      docNumber: "DOC-2026-0001",
      docType: "sop",
      reviewDate: "2026-08-01",
      tags: "safety,operations",
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects invalid payload", () => {
    const parsed = DocumentSchema.safeParse({
      title: "x",
      description: "short",
      status: "draft",
      docNumber: "D",
      docType: "sop",
    });

    expect(parsed.success).toBe(false);
  });
});
